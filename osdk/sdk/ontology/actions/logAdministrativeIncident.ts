import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logAdministrativeIncident {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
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
    incidentType: {
      displayName: 'IncidentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportedBy: {
      displayName: 'ReportedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolutionStatus: {
      displayName: 'ResolutionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Creates a new administrative incident log entry with initial severity and resolution status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentType: ActionParam.PrimitiveType<'string'>;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportedBy: ActionParam.PrimitiveType<'string'>;

    readonly resolutionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new administrative incident log entry with initial severity and resolution status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logAdministrativeIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logAdministrativeIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new administrative incident log entry with initial severity and resolution status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentType
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"string">} reportedBy
 * @param {ActionParam.PrimitiveType<"string">} [resolutionStatus]
 * @param {ActionParam.PrimitiveType<"integer">} [severityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logAdministrativeIncident extends ActionDefinition<logAdministrativeIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logAdministrativeIncident';
    description: 'Creates a new administrative incident log entry with initial severity and resolution status.';
    displayName: 'Log Administrative Incident';
    modifiedEntities: {
      IncidentLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logAdministrativeIncident.ParamsDefinition;
    rid: 'ri.action.log-administrative-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-administrative-incident';

    signatures: logAdministrativeIncident.Signatures;
  };
  apiName: 'logAdministrativeIncident';
  type: 'action';
  unsanitizedApiName: 'log-administrative-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const logAdministrativeIncident: logAdministrativeIncident = {
  apiName: 'logAdministrativeIncident',
  type: 'action',
  unsanitizedApiName: 'log-administrative-incident',
  osdkMetadata: $osdkMetadata,
};
