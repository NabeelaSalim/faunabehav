from fastapi import APIRouter, UploadFile, File, Form
from pathlib import Path
import shutil
import cv2
import os
from dotenv import load_dotenv
from supabase import create_client

from services.run_pipeline import run_pipeline
from services.database_service import (
    save_observation,
    save_alert
)

router = APIRouter()

load_dotenv()

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)


@router.get("/")
def get_events():
    response = (
        supabase
        .table("events")
        .select("*")
        .order("event_id", desc=True)
        .execute()
    )

    return response.data


@router.post("/inference")
async def run_inference(
    file: UploadFile = File(...),
    device_id: int = Form(...)
):
    print("========== ENDPOINT HIT ==========")

    # ----------------------------
    # Save uploaded video
    # ----------------------------
    upload_dir = Path("uploads")
    upload_dir.mkdir(exist_ok=True)

    video_path = upload_dir / file.filename

    with open(video_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # ----------------------------
    # Extract first frame
    # ----------------------------
    frames_dir = Path("frames")
    frames_dir.mkdir(exist_ok=True)

    cap = cv2.VideoCapture(str(video_path))
    success, frame = cap.read()
    cap.release()

    frame_path = None

    if success:
        frame_name = f"{video_path.stem}.jpg"
        frame_path = frames_dir / frame_name
        cv2.imwrite(str(frame_path), frame)

    # ----------------------------
    # Run AI pipeline
    # ----------------------------
    result = run_pipeline(str(video_path))

    print("========== RESULT ==========")
    print(result)
    print("============================")

    # Add frame_path to response
    result["frame_path"] = (
        str(frame_path).replace("\\", "/")
        if frame_path
        else None
    )

    # ----------------------------
    # No animal detected
    # ----------------------------
    if result.get("decision") == "no_target_species_detected":
        return result

    # ----------------------------
    # Save event
    # ----------------------------
    event_data = {
        "device_id": device_id,
        "animal": result["detected_species"],
        "behaviour": result["predicted_behaviour"],
        "confidence": result["behaviour_confidence"],
        "risk_level": result["risk_level"],
        "deterrence_action": ", ".join(result["actions"]),
        "frame_path": result["frame_path"]
    }

    save_observation(event_data)

    # ----------------------------
    # Save alert if high risk
    # ----------------------------
    if result["risk_level"] == "high":
        latest_event = (
            supabase
            .table("events")
            .select("event_id")
            .order("event_id", desc=True)
            .limit(1)
            .execute()
        )

        event_id = latest_event.data[0]["event_id"]

        alert_data = {
            "event_id": event_id,
            "status": "Active",
            "deterrence_action": ", ".join(result["actions"]),
            "acknowledged_by": None,
            "risk_level": result["risk_level"]
        }

    save_alert(alert_data)

    try:
        if video_path.exists():
            video_path.unlink()
            print(f"Deleted uploaded video: {video_path}")
    except Exception as e:
        print(f"Failed to delete uploaded video: {e}")

    return result