export type BehaviourType = "Grazing" | "Approaching" | "Loitering" | "Fleeing" | "Foraging" | "Charging";
export type RiskLevel = "high" | "medium" | "low";

export const mockDetections = [
  { id: 1, species: "Wild Boar", zone: "Zone A", time: "2 min ago", confidence: 94, image: "🐗", severity: "high" as RiskLevel, behaviour: "Approaching" as BehaviourType, deterrentUsed: "Ultrasonic", resolved: false },
  { id: 2, species: "Deer", zone: "Zone C", time: "8 min ago", confidence: 89, image: "🦌", severity: "medium" as RiskLevel, behaviour: "Grazing" as BehaviourType, deterrentUsed: "LED Strobe", resolved: false },
  { id: 3, species: "Monkey", zone: "Zone B", time: "15 min ago", confidence: 91, image: "🐒", severity: "high" as RiskLevel, behaviour: "Foraging" as BehaviourType, deterrentUsed: "Sprinkler", resolved: false },
  { id: 4, species: "Peacock", zone: "Zone D", time: "22 min ago", confidence: 97, image: "🦚", severity: "low" as RiskLevel, behaviour: "Grazing" as BehaviourType, deterrentUsed: null, resolved: true },
  { id: 5, species: "Elephant", zone: "Zone A", time: "35 min ago", confidence: 99, image: "🐘", severity: "high" as RiskLevel, behaviour: "Charging" as BehaviourType, deterrentUsed: "Sound Alarm", resolved: false },
  { id: 6, species: "Wild Boar", zone: "Zone E", time: "1 hr ago", confidence: 87, image: "🐗", severity: "medium" as RiskLevel, behaviour: "Loitering" as BehaviourType, deterrentUsed: "Ultrasonic", resolved: true },
];

export const mockFieldStatus = [
  { field: "North Paddy", status: "active" as const, cameras: 4, alerts: 2 },
  { field: "South Orchard", status: "active" as const, cameras: 6, alerts: 0 },
  { field: "East Vineyard", status: "warning" as const, cameras: 3, alerts: 5 },
  { field: "West Plantation", status: "active" as const, cameras: 5, alerts: 1 },
  { field: "Central Nursery", status: "offline" as const, cameras: 2, alerts: 0 },
];

export const mockIntrusionData = [
  { month: "Jan", intrusions: 45, deterred: 38, damage: 7 },
  { month: "Feb", intrusions: 52, deterred: 47, damage: 5 },
  { month: "Mar", intrusions: 38, deterred: 35, damage: 3 },
  { month: "Apr", intrusions: 64, deterred: 60, damage: 4 },
  { month: "May", intrusions: 71, deterred: 68, damage: 3 },
  { month: "Jun", intrusions: 55, deterred: 53, damage: 2 },
];

export const mockDeterrentEfficacy = [
  { name: "Ultrasonic", efficacy: 87, activations: 342 },
  { name: "LED Strobe", efficacy: 72, activations: 218 },
  { name: "Sprinkler", efficacy: 91, activations: 156 },
  { name: "Sound Alarm", efficacy: 65, activations: 89 },
];

export const mockBehaviourBreakdown = [
  { behaviour: "Grazing", count: 42 },
  { behaviour: "Approaching", count: 28 },
  { behaviour: "Loitering", count: 18 },
  { behaviour: "Fleeing", count: 15 },
  { behaviour: "Foraging", count: 22 },
  { behaviour: "Charging", count: 5 },
];

export const mockPeakHours = [
  { hour: "00", count: 2 }, { hour: "01", count: 1 }, { hour: "02", count: 3 },
  { hour: "03", count: 5 }, { hour: "04", count: 8 }, { hour: "05", count: 12 },
  { hour: "06", count: 18 }, { hour: "07", count: 14 }, { hour: "08", count: 6 },
  { hour: "09", count: 3 }, { hour: "10", count: 2 }, { hour: "11", count: 1 },
  { hour: "12", count: 1 }, { hour: "13", count: 2 }, { hour: "14", count: 3 },
  { hour: "15", count: 4 }, { hour: "16", count: 7 }, { hour: "17", count: 15 },
  { hour: "18", count: 22 }, { hour: "19", count: 19 }, { hour: "20", count: 11 },
  { hour: "21", count: 8 }, { hour: "22", count: 5 }, { hour: "23", count: 3 },
];

export const mockModelMetrics = {
  yolov5: { accuracy: 92.4, recall: 89.7, f1: 91.0, precision: 94.1, inferenceTime: 23 },
  yolov8: { accuracy: 96.1, recall: 93.8, f1: 94.9, precision: 96.0, inferenceTime: 18 },
};

export const mockInferenceLogs = [
  { id: 1, timestamp: "14:23:05.342", species: "Wild Boar", latency: "18ms", deterrent: "Ultrasonic", status: "success" as const },
  { id: 2, timestamp: "14:22:51.891", species: "Deer", latency: "22ms", deterrent: "LED Strobe", status: "success" as const },
  { id: 3, timestamp: "14:21:33.124", species: "Monkey", latency: "45ms", deterrent: "Sprinkler", status: "delayed" as const },
  { id: 4, timestamp: "14:20:17.667", species: "Peacock", latency: "15ms", deterrent: "None", status: "success" as const },
  { id: 5, timestamp: "14:19:02.445", species: "Elephant", latency: "12ms", deterrent: "Sound Alarm", status: "success" as const },
  { id: 6, timestamp: "14:17:48.223", species: "Wild Boar", latency: "67ms", deterrent: "Ultrasonic", status: "timeout" as const },
];

export const mockNodes = [
  { id: "CAM-001", type: "Camera" as const, location: "Zone A", status: "online" as const, battery: 87, signal: 92 },
  { id: "RAD-002", type: "Radar" as const, location: "Zone A", status: "online" as const, battery: 94, signal: 88 },
  { id: "CAM-003", type: "Camera" as const, location: "Zone B", status: "online" as const, battery: 72, signal: 95 },
  { id: "THR-004", type: "Thermal" as const, location: "Zone B", status: "warning" as const, battery: 35, signal: 67 },
  { id: "CAM-005", type: "Camera" as const, location: "Zone C", status: "offline" as const, battery: 0, signal: 0 },
  { id: "FEN-006", type: "Fence" as const, location: "Zone D", status: "online" as const, battery: 91, signal: 84 },
  { id: "RAD-007", type: "Radar" as const, location: "Zone E", status: "online" as const, battery: 63, signal: 91 },
  { id: "CAM-008", type: "Camera" as const, location: "Zone E", status: "online" as const, battery: 80, signal: 78 },
];

export const mockUsers = [
  { id: 1, name: "Rajesh Kumar", role: "Farmer" as const, devices: 4, zone: "Zone A", status: "active" as const },
  { id: 2, name: "Anita Sharma", role: "Farmer" as const, devices: 6, zone: "Zone B-C", status: "active" as const },
  { id: 3, name: "Dr. Priya Nair", role: "AI Developer" as const, devices: 0, zone: "All", status: "active" as const },
  { id: 4, name: "Suresh Patel", role: "Farmer" as const, devices: 3, zone: "Zone D", status: "inactive" as const },
  { id: 5, name: "Vikram Singh", role: "System Admin" as const, devices: 0, zone: "All", status: "active" as const },
];

export const mockCalendarEvents = [
  { date: "2026-03-10", event: "Elephant Migration Expected", severity: "high" as const, advisory: "Reinforce Zone A perimeter. Enable all deterrents." },
  { date: "2026-03-15", event: "Wild Boar Breeding Season", severity: "medium" as const, advisory: "Increase camera sensitivity in northern zones." },
  { date: "2026-03-22", event: "Deer Herd Movement", severity: "medium" as const, advisory: "Monitor eastern corridors. LED strobes recommended." },
  { date: "2026-04-01", event: "Monkey Troop Activity Peak", severity: "high" as const, advisory: "Activate sprinklers on orchard perimeter. High alert." },
];

export const mockSpeciesThresholds = [
  { species: "Wild Boar", sensitivity: 85, minConfidence: 70, deterrentPriority: ["Ultrasonic", "Sprinkler"] },
  { species: "Deer", sensitivity: 70, minConfidence: 75, deterrentPriority: ["LED Strobe", "Sound Alarm"] },
  { species: "Monkey", sensitivity: 90, minConfidence: 65, deterrentPriority: ["Sprinkler", "Ultrasonic"] },
  { species: "Elephant", sensitivity: 95, minConfidence: 80, deterrentPriority: ["Sound Alarm", "LED Strobe"] },
  { species: "Peacock", sensitivity: 40, minConfidence: 85, deterrentPriority: ["None"] },
];

// ─── Admin: Behaviour Profile Database ───
export const mockBehaviourHistory = [
  { id: 1, species: "Wild Boar", behaviour: "Approaching", zone: "Zone A", timestamp: "2026-03-08 06:12", confidence: 94, deterrentUsed: "Ultrasonic", outcome: "Deterred" as const },
  { id: 2, species: "Deer", behaviour: "Grazing", zone: "Zone C", timestamp: "2026-03-08 05:48", confidence: 89, deterrentUsed: "LED Strobe", outcome: "Deterred" as const },
  { id: 3, species: "Monkey", behaviour: "Foraging", zone: "Zone B", timestamp: "2026-03-08 05:30", confidence: 91, deterrentUsed: "Sprinkler", outcome: "Deterred" as const },
  { id: 4, species: "Elephant", behaviour: "Charging", zone: "Zone A", timestamp: "2026-03-07 18:22", confidence: 99, deterrentUsed: "Sound Alarm", outcome: "Partial" as const },
  { id: 5, species: "Wild Boar", behaviour: "Loitering", zone: "Zone E", timestamp: "2026-03-07 17:45", confidence: 87, deterrentUsed: "Ultrasonic", outcome: "Deterred" as const },
  { id: 6, species: "Monkey", behaviour: "Foraging", zone: "Zone B", timestamp: "2026-03-07 14:10", confidence: 85, deterrentUsed: "Sprinkler", outcome: "Failed" as const },
  { id: 7, species: "Deer", behaviour: "Fleeing", zone: "Zone D", timestamp: "2026-03-07 12:30", confidence: 92, deterrentUsed: "None", outcome: "Deterred" as const },
  { id: 8, species: "Peacock", behaviour: "Grazing", zone: "Zone D", timestamp: "2026-03-07 10:15", confidence: 97, deterrentUsed: "None", outcome: "Ignored" as const },
];

export const mockBehaviourRules = [
  { id: 1, species: "Wild Boar", behaviour: "Approaching", action: "Activate Ultrasonic + Sprinkler", priority: "High", enabled: true },
  { id: 2, species: "Wild Boar", behaviour: "Loitering", action: "Activate Ultrasonic", priority: "Medium", enabled: true },
  { id: 3, species: "Elephant", behaviour: "Charging", action: "Sound Alarm + Alert Farmer", priority: "Critical", enabled: true },
  { id: 4, species: "Elephant", behaviour: "Approaching", action: "Sound Alarm", priority: "High", enabled: true },
  { id: 5, species: "Monkey", behaviour: "Foraging", action: "Activate Sprinkler", priority: "High", enabled: true },
  { id: 6, species: "Deer", behaviour: "Grazing", action: "LED Strobe", priority: "Medium", enabled: true },
  { id: 7, species: "Deer", behaviour: "Approaching", action: "LED Strobe + Sound", priority: "High", enabled: false },
  { id: 8, species: "Peacock", behaviour: "Grazing", action: "No Action", priority: "Low", enabled: false },
];

// ─── Admin: Behaviour Categories ───
export const mockBehaviourCategories = [
  { id: 1, name: "Grazing", riskLevel: "Low" as const, trainingSamples: 4250, lastUpdated: "2026-03-05", status: "Active" as const, description: "Animal feeding on vegetation in a stationary or slow-moving pattern" },
  { id: 2, name: "Approaching", riskLevel: "High" as const, trainingSamples: 3180, lastUpdated: "2026-03-07", status: "Active" as const, description: "Animal moving directly toward protected zone boundary" },
  { id: 3, name: "Loitering", riskLevel: "Medium" as const, trainingSamples: 2890, lastUpdated: "2026-03-04", status: "Active" as const, description: "Animal remaining in one area for extended period without clear purpose" },
  { id: 4, name: "Fleeing", riskLevel: "Low" as const, trainingSamples: 1560, lastUpdated: "2026-02-28", status: "Active" as const, description: "Animal running away from deterrent or perceived threat" },
  { id: 5, name: "Foraging", riskLevel: "High" as const, trainingSamples: 3420, lastUpdated: "2026-03-06", status: "Active" as const, description: "Active food-seeking behavior near crop zones" },
  { id: 6, name: "Charging", riskLevel: "Critical" as const, trainingSamples: 890, lastUpdated: "2026-03-08", status: "Active" as const, description: "Aggressive forward movement — immediate threat" },
  { id: 7, name: "Resting", riskLevel: "Low" as const, trainingSamples: 1120, lastUpdated: "2026-02-20", status: "Inactive" as const, description: "Animal lying down or stationary — no threat" },
  { id: 8, name: "Territorial Display", riskLevel: "Medium" as const, trainingSamples: 640, lastUpdated: "2026-02-15", status: "Inactive" as const, description: "Marking or defensive posturing behavior" },
];

// ─── Admin: Behaviour Rule Change Log ───
export const mockBehaviourChangeLog = [
  { id: 1, timestamp: "2026-03-08 09:15", action: "Rule Updated", detail: "Elephant → Charging: Changed action from 'Sound Alarm' to 'Sound Alarm + Alert Farmer'", user: "Vikram Singh" },
  { id: 2, timestamp: "2026-03-07 14:30", action: "Rule Disabled", detail: "Deer → Approaching: Temporarily disabled for testing", user: "Dr. Priya Nair" },
  { id: 3, timestamp: "2026-03-06 10:00", action: "New Category", detail: "Added 'Territorial Display' as new behaviour category", user: "Dr. Priya Nair" },
  { id: 4, timestamp: "2026-03-05 16:45", action: "Rule Updated", detail: "Wild Boar → Approaching: Increased priority from Medium to High", user: "Vikram Singh" },
  { id: 5, timestamp: "2026-03-04 11:20", action: "Rule Enabled", detail: "Peacock → Grazing: Re-enabled with 'No Action' status", user: "Vikram Singh" },
];

// ─── Admin: Model Performance ───
export const mockModelPerformance = {
  current: {
    version: "v3.2.1",
    deployedAt: "2026-02-15",
    accuracy: 94.2,
    precision: 95.8,
    recall: 91.4,
    f1Score: 93.6,
    falseAlarmRate: 3.1,
    missedDetectionRate: 2.4,
    avgInferenceTime: 18,
    totalInferences: 12847,
  },
  previous: {
    version: "v3.1.0",
    accuracy: 91.0,
    precision: 93.1,
    recall: 88.2,
    f1Score: 90.6,
    falseAlarmRate: 6.9,
    missedDetectionRate: 5.8,
    avgInferenceTime: 23,
  },
};

export const mockAccuracyOverTime = [
  { date: "Feb 7", accuracy: 91.2, falseAlarm: 6.8, missed: 5.5 },
  { date: "Feb 14", accuracy: 92.1, falseAlarm: 6.1, missed: 4.8 },
  { date: "Feb 21", accuracy: 93.0, falseAlarm: 5.5, missed: 3.9 },
  { date: "Feb 28", accuracy: 93.8, falseAlarm: 4.8, missed: 3.4 },
  { date: "Mar 7", accuracy: 94.2, falseAlarm: 3.1, missed: 2.4 },
];

export const mockWeeklyFalseVsMissed = [
  { week: "Week 1", falseAlarm: 6.8, missed: 5.5 },
  { week: "Week 2", falseAlarm: 6.1, missed: 4.8 },
  { week: "Week 3", falseAlarm: 5.5, missed: 3.9 },
  { week: "Week 4", falseAlarm: 4.8, missed: 3.4 },
  { week: "Week 5", falseAlarm: 3.1, missed: 2.4 },
];

export const mockPerSpeciesAccuracy = [
  { species: "Wild Boar", accuracy: 96.1, falseAlarm: 2.8, missed: 1.2 },
  { species: "Deer", accuracy: 93.4, falseAlarm: 5.1, missed: 3.7 },
  { species: "Monkey", accuracy: 91.8, falseAlarm: 6.3, missed: 4.4 },
  { species: "Elephant", accuracy: 97.5, falseAlarm: 1.2, missed: 0.8 },
  { species: "Peacock", accuracy: 89.2, falseAlarm: 8.4, missed: 5.1 },
];

export const mockPerBehaviourAccuracy = [
  { behaviour: "Grazing", accuracy: 96.2, badge: "Excellent" as const },
  { behaviour: "Approaching", accuracy: 94.5, badge: "Good" as const },
  { behaviour: "Loitering", accuracy: 92.1, badge: "Good" as const },
  { behaviour: "Fleeing", accuracy: 90.8, badge: "Fair" as const },
  { behaviour: "Foraging", accuracy: 93.7, badge: "Good" as const },
  { behaviour: "Charging", accuracy: 97.8, badge: "Excellent" as const },
  { behaviour: "Resting", accuracy: 88.4, badge: "Fair" as const },
  { behaviour: "Territorial Display", accuracy: 85.2, badge: "Needs Improvement" as const },
];

// ─── Admin: Model Retraining ───
export type RetrainingStatus = "pending" | "training" | "validating" | "ready" | "deployed" | "rejected";

export const mockRetrainingJobs = [
  {
    id: "RT-007",
    version: "v3.3.0-rc1",
    status: "ready" as RetrainingStatus,
    startedAt: "2026-03-07 22:00",
    completedAt: "2026-03-08 04:30",
    datasetSize: 15420,
    newSamples: 1230,
    validationAccuracy: 95.1,
    validationF1: 94.3,
    improvementVsCurrent: "+0.9%",
    initiatedBy: "System (Auto)",
    notes: "Added 1,230 new wild boar + monkey samples from Feb-Mar field data.",
  },
  {
    id: "RT-006",
    version: "v3.2.1",
    status: "deployed" as RetrainingStatus,
    startedAt: "2026-02-14 20:00",
    completedAt: "2026-02-15 03:15",
    datasetSize: 14190,
    newSamples: 980,
    validationAccuracy: 94.2,
    validationF1: 93.6,
    improvementVsCurrent: "+3.2%",
    initiatedBy: "Dr. Priya Nair",
    notes: "Major improvement on elephant detection after adding thermal imagery data.",
  },
  {
    id: "RT-005",
    version: "v3.1.1-rc1",
    status: "rejected" as RetrainingStatus,
    startedAt: "2026-02-01 18:00",
    completedAt: "2026-02-02 01:45",
    datasetSize: 13210,
    newSamples: 450,
    validationAccuracy: 90.8,
    validationF1: 89.9,
    improvementVsCurrent: "-0.2%",
    initiatedBy: "System (Auto)",
    notes: "Regression in deer detection accuracy. Rejected — insufficient training samples.",
  },
];

// ─── Admin: Farmer Feedback ───
export const mockFarmerFeedback = [
  { id: 1, farmerName: "Rajesh Kumar", zone: "Zone A", alertSpecies: "Wild Boar", alertBehaviour: "Approaching", alertTime: "2026-03-08 06:12", comment: "This was a false alarm — it was my dog running near the fence.", type: "false_alarm" as const, status: "pending" as const },
  { id: 2, farmerName: "Anita Sharma", zone: "Zone B", alertSpecies: "Monkey", alertBehaviour: "Foraging", alertTime: "2026-03-07 14:10", comment: "Correct detection but the monkey was already gone when sprinkler activated. Needs faster response.", type: "timing" as const, status: "pending" as const },
  { id: 3, farmerName: "Suresh Patel", zone: "Zone D", alertSpecies: "Deer", alertBehaviour: "Grazing", alertTime: "2026-03-07 12:30", comment: "Misclassified — the deer was actually approaching, not grazing. It entered the crop area.", type: "misclassified" as const, status: "pending" as const },
  { id: 4, farmerName: "Rajesh Kumar", zone: "Zone A", alertSpecies: "Elephant", alertBehaviour: "Charging", alertTime: "2026-03-06 18:22", comment: "Accurate detection and the sound alarm worked perfectly. Great response time.", type: "confirmed" as const, status: "reviewed" as const },
  { id: 5, farmerName: "Anita Sharma", zone: "Zone C", alertSpecies: "Peacock", alertBehaviour: "Grazing", alertTime: "2026-03-06 10:15", comment: "Why am I getting alerts for peacocks? They're not a threat. Please disable peacock alerts.", type: "false_alarm" as const, status: "pending" as const },
  { id: 6, farmerName: "Suresh Patel", zone: "Zone D", alertSpecies: "Wild Boar", alertBehaviour: "Loitering", alertTime: "2026-03-05 17:45", comment: "Detection was correct. Boar stayed for 20 mins. Ultrasonic eventually worked.", type: "confirmed" as const, status: "reviewed" as const },
];

// ─── Admin: System Logs ───
export type LogLevel = "info" | "warning" | "error";

export const mockSystemLogs = [
  { id: 1, timestamp: "2026-03-08 09:45:12", level: "info" as LogLevel, source: "Detection Engine", message: "Model v3.2.1 inference pipeline healthy. Avg latency: 18ms." },
  { id: 2, timestamp: "2026-03-08 09:30:05", level: "warning" as LogLevel, source: "Hardware Monitor", message: "THR-004 (Zone B) battery at 35%. Schedule maintenance." },
  { id: 3, timestamp: "2026-03-08 09:15:33", level: "info" as LogLevel, source: "Retraining Pipeline", message: "RT-007 validation complete. Accuracy: 95.1%. Ready for deployment." },
  { id: 4, timestamp: "2026-03-08 08:45:00", level: "error" as LogLevel, source: "Camera Service", message: "CAM-005 (Zone C) connection lost. Last heartbeat: 08:44:32. Retrying..." },
  { id: 5, timestamp: "2026-03-08 08:30:17", level: "info" as LogLevel, source: "Deterrent System", message: "Ultrasonic deterrent activated in Zone A. Target: Wild Boar. Confidence: 94%." },
  { id: 6, timestamp: "2026-03-08 08:12:45", level: "warning" as LogLevel, source: "Detection Engine", message: "Peacock detection rate high in Zone D. Consider adjusting sensitivity threshold." },
  { id: 7, timestamp: "2026-03-08 07:55:22", level: "info" as LogLevel, source: "Auth Service", message: "User 'Rajesh Kumar' logged in from mobile device." },
  { id: 8, timestamp: "2026-03-08 07:30:00", level: "info" as LogLevel, source: "Scheduler", message: "Daily model health check completed. All metrics within acceptable range." },
  { id: 9, timestamp: "2026-03-08 06:00:00", level: "info" as LogLevel, source: "Backup Service", message: "Database backup completed successfully. Size: 2.4GB." },
  { id: 10, timestamp: "2026-03-07 23:45:11", level: "error" as LogLevel, source: "Retraining Pipeline", message: "GPU memory allocation failed during RT-007 epoch 42. Auto-retried successfully." },
  { id: 11, timestamp: "2026-03-07 22:00:00", level: "info" as LogLevel, source: "Retraining Pipeline", message: "RT-007 training initiated. Dataset: 15,420 samples (1,230 new)." },
  { id: 12, timestamp: "2026-03-07 18:22:05", level: "warning" as LogLevel, source: "Detection Engine", message: "Elephant charging detected in Zone A. Severity: CRITICAL. Sound alarm triggered." },
  { id: 13, timestamp: "2026-03-07 14:10:33", level: "info" as LogLevel, source: "Deterrent System", message: "Sprinkler system activated in Zone B. Target: Monkey (Foraging)." },
  { id: 14, timestamp: "2026-03-07 12:00:00", level: "warning" as LogLevel, source: "Hardware Monitor", message: "RAD-007 signal strength dropped to 65%. Possible interference." },
  { id: 15, timestamp: "2026-03-07 08:00:00", level: "info" as LogLevel, source: "System", message: "FaunaBehav system startup complete. All services operational." },
];
