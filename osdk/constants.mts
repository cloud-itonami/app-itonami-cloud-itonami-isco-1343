export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1343" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-134-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.agedcareadmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1343" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aged Care Services Manager Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated administrative ontology for ISCO-08 1343 (Aged Care Services Managers) covering staff scheduling, resident records, family correspondence, and incident logging within a facility." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aged-care-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentRecord": "entityId",
  "StaffSchedule": "entityId",
  "FamilyCorrespondence": "entityId",
  "IncidentLog": "entityId",
  "ComplianceRecord": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-staff-schedule": {
    "objectType": "StaffSchedule",
    "primaryKey": "entityId"
  },
  "log-administrative-incident": {
    "objectType": "IncidentLog",
    "primaryKey": "entityId"
  },
  "send-family-correspondence": {
    "objectType": "FamilyCorrespondence",
    "primaryKey": "entityId"
  },
  "record-compliance-audit": {
    "objectType": "ComplianceRecord",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
