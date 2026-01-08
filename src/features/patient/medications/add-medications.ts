import { ApiConnector } from "../../../api/api-connector";
import { DataAdd } from "../../../models/data-add";
import { Patient } from "../patient";

// Supported medication groups and common medications
export const MEDICATION_GROUPS = [
  "Beta-blocker",
  "ACE inhibitor",
  "ARB",
  "Diuretic",
  "Calcium channel blocker",
  "Statin",
  "Anticoagulant",
  "Antiplatelet",
  "Other",
];

export const MEDICATIONS_BY_GROUP: Record<string, string[]> = {
  "Beta-blocker": ["Metoprolol", "Carvedilol", "Bisoprolol", "Atenolol", "Propranolol"],
  "ACE inhibitor": ["Lisinopril", "Enalapril", "Ramipril", "Captopril", "Perindopril"],
  "ARB": ["Losartan", "Valsartan", "Candesartan", "Irbesartan", "Telmisartan"],
  "Diuretic": ["Furosemide", "Hydrochlorothiazide", "Spironolactone", "Bumetanide", "Metolazone"],
  "Calcium channel blocker": ["Amlodipine", "Diltiazem", "Verapamil", "Nifedipine", "Felodipine"],
  "Statin": ["Atorvastatin", "Rosuvastatin", "Simvastatin", "Pravastatin", "Lovastatin"],
  "Anticoagulant": ["Warfarin", "Apixaban", "Rivaroxaban", "Dabigatran", "Edoxaban"],
  "Antiplatelet": ["Aspirin", "Clopidogrel", "Prasugrel", "Ticagrelor"],
  "Other": ["Other"],
};

export const MEDICATION_UNITS = ["mg", "mcg", "g", "mL", "units"];

export class AddMedications extends DataAdd {
  medicationGroups = MEDICATION_GROUPS;
  medicationsByGroup = MEDICATIONS_BY_GROUP;
  medicationUnits = MEDICATION_UNITS;

  constructor(api: ApiConnector, patient: Patient) {
    super(api, patient);
    this.initFields = [
      "medication_started",
      "medication_group",
      "medication_name",
      "medication_unit",
    ];
    this.desc = "Patient medications";
    this.bodyField = "medications";
    this.endpoint = "medications/bulk";
    this.defaultDateTimeName = "Now";
    this.defaultDateTimeFields = ["medication_started"];
    this.reloadToTab = "medications";
    this.requiredFields = [
      "medication_started",
      "medication_name",
      "medication_dose",
    ];
  }

  async initEmpty() {
    this.defaultDateTime = new Date().toISOString();
    // Create one empty row to start with
    this.addingList = [
      {
        medication_started: this.defaultDateTime,
        medication_group: this.medicationGroups[0],
        medication_name: this.medicationsByGroup[this.medicationGroups[0]][0],
        medication_unit: this.medicationUnits[0],
      },
    ];
  }

  addItem() {
    this.addingList.push({
      medication_started: this.defaultDateTime,
      medication_group: this.medicationGroups[0],
      medication_name: this.medicationsByGroup[this.medicationGroups[0]][0],
      medication_unit: this.medicationUnits[0],
    });
  }

  getMedicationsForGroup(group: string): string[] {
    return this.medicationsByGroup[group] || ["Other"];
  }
}
