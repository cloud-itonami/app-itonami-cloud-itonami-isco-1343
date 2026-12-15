import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordComplianceAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditScore: {
      displayName: 'AuditScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dueDate: {
      displayName: 'DueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAuditDate: {
      displayName: 'LastAuditDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regulationCode: {
      displayName: 'RegulationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates a compliance record with the latest audit date, score, and compliance status.
   */
  export interface Params {
    readonly auditScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAuditDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regulationCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a compliance record with the latest audit date, score, and compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordComplianceAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordComplianceAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a compliance record with the latest audit date, score, and compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [auditScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompliant
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditDate]
 * @param {ActionParam.PrimitiveType<"string">} regulationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordComplianceAudit extends ActionDefinition<recordComplianceAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordComplianceAudit';
    description: 'Updates a compliance record with the latest audit date, score, and compliance status.';
    displayName: 'Record Compliance Audit';
    modifiedEntities: {
      ComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordComplianceAudit.ParamsDefinition;
    rid: 'ri.action.record-compliance-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-compliance-audit';

    signatures: recordComplianceAudit.Signatures;
  };
  apiName: 'recordComplianceAudit';
  type: 'action';
  unsanitizedApiName: 'record-compliance-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordComplianceAudit: recordComplianceAudit = {
  apiName: 'recordComplianceAudit',
  type: 'action',
  unsanitizedApiName: 'record-compliance-audit',
  osdkMetadata: $osdkMetadata,
};
