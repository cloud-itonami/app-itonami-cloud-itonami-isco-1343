import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1343 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResidentRecord = defineObject({
  apiName: "ResidentRecord",
  displayName: "Resident Record",
  pluralDisplayName: "Resident Records",
  description: "Administrative record for a resident of the aged care facility, excluding clinical care plans.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residentName: str(),
    admissionDate: ts(),
    bedNumber: str(),
    familyContactName: str(),
    familyContactPhone: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffSchedule = defineObject({
  apiName: "StaffSchedule",
  displayName: "Staff Schedule",
  pluralDisplayName: "Staff Schedules",
  description: "Administrative scheduling record for facility staff shifts and assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    roleCategory: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFamilyCorrespondence = defineObject({
  apiName: "FamilyCorrespondence",
  displayName: "Family Correspondence",
  pluralDisplayName: "Family Correspondences",
  description: "Record of administrative correspondence sent to or received from resident families.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    correspondenceType: str(),
    sentDate: ts(),
    subjectLine: str(),
    residentRef: str(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentLog = defineObject({
  apiName: "IncidentLog",
  displayName: "Incident Log",
  pluralDisplayName: "Incident Logs",
  description: "Administrative incident record for facility events requiring documentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentType: str(),
    occurredAt: ts(),
    reportedBy: str(),
    resolutionStatus: str(),
    severityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRecord = defineObject({
  apiName: "ComplianceRecord",
  displayName: "Compliance Record",
  pluralDisplayName: "Compliance Records",
  description: "Administrative compliance tracking record for regulatory and audit obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationCode: str(),
    dueDate: ts(),
    isCompliant: bool(),
    lastAuditDate: ts(),
    auditScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "Record of a governor-gated approval or rejection decision on an administrative action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    decidedAt: ts(),
    decidedBy: str(),
    rationale: str(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResidentHasCorrespondence = defineLink({
  apiName: "residentHasCorrespondence",
  one: {
    object: objResidentRecord,
    metadata: {
      apiName: "correspondenceRecords",
      displayName: "correspondenceRecords",
      pluralDisplayName: "correspondenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFamilyCorrespondence,
    metadata: {
      apiName: "residentRecord",
      displayName: "residentRecord",
      pluralDisplayName: "residentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStaffScheduleForResident = defineLink({
  apiName: "staffScheduleForResident",
  one: {
    object: objStaffSchedule,
    metadata: {
      apiName: "assignedResidents",
      displayName: "assignedResidents",
      pluralDisplayName: "assignedResidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentRecord,
    metadata: {
      apiName: "scheduleEntry",
      displayName: "scheduleEntry",
      pluralDisplayName: "scheduleEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentRelatedToResident = defineLink({
  apiName: "incidentRelatedToResident",
  one: {
    object: objIncidentLog,
    metadata: {
      apiName: "relatedIncidents",
      displayName: "relatedIncidents",
      pluralDisplayName: "relatedIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentRecord,
    metadata: {
      apiName: "incidentEntry",
      displayName: "incidentEntry",
      pluralDisplayName: "incidentEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceCoversIncident = defineLink({
  apiName: "complianceCoversIncident",
  one: {
    object: objComplianceRecord,
    metadata: {
      apiName: "coveredIncidents",
      displayName: "coveredIncidents",
      pluralDisplayName: "coveredIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentLog,
    metadata: {
      apiName: "complianceRecord",
      displayName: "complianceRecord",
      pluralDisplayName: "complianceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecidedOnSchedule = defineLink({
  apiName: "governorDecidedOnSchedule",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decidedSchedules",
      displayName: "decidedSchedules",
      pluralDisplayName: "decidedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffSchedule,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveStaffSchedule = defineCreateObjectAction({
  objectType: objStaffSchedule,
  apiName: "approve-staff-schedule",
  displayName: "Approve Staff Schedule",
  description: "Approves a pending staff schedule entry, setting isApproved to true after governor validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAdministrativeIncident = defineCreateObjectAction({
  objectType: objIncidentLog,
  apiName: "log-administrative-incident",
  displayName: "Log Administrative Incident",
  description: "Creates a new administrative incident log entry with initial severity and resolution status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentType: reqStr(),
    occurredAt: reqTs(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSendFamilyCorrespondence = defineCreateObjectAction({
  objectType: objFamilyCorrespondence,
  apiName: "send-family-correspondence",
  displayName: "Send Family Correspondence",
  description: "Dispatches an administrative correspondence record to a resident's family contact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    correspondenceType: reqStr(),
    sentDate: reqTs(),
    subjectLine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceRecord,
  apiName: "record-compliance-audit",
  displayName: "Record Compliance Audit",
  description: "Updates a compliance record with the latest audit date, score, and compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulationCode: reqStr(),
    dueDate: reqTs(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalates a governor decision for human review when automated approval is not possible.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    decidedAt: reqTs(),
    decidedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
