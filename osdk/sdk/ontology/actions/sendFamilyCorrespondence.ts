import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sendFamilyCorrespondence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    correspondenceType: {
      displayName: 'CorrespondenceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    residentRef: {
      displayName: 'ResidentRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sentDate: {
      displayName: 'SentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    subjectLine: {
      displayName: 'SubjectLine';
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
   * Dispatches an administrative correspondence record to a resident's family contact.
   */
  export interface Params {
    readonly correspondenceType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly residentRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly sentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches an administrative correspondence record to a resident's family contact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sendFamilyCorrespondence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sendFamilyCorrespondence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches an administrative correspondence record to a resident's family contact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} correspondenceType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"string">} [residentRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} sentDate
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sendFamilyCorrespondence extends ActionDefinition<sendFamilyCorrespondence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sendFamilyCorrespondence';
    description: "Dispatches an administrative correspondence record to a resident's family contact.";
    displayName: 'Send Family Correspondence';
    modifiedEntities: {
      FamilyCorrespondence: {
        created: true;
        modified: false;
      };
    };
    parameters: sendFamilyCorrespondence.ParamsDefinition;
    rid: 'ri.action.send-family-correspondence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'send-family-correspondence';

    signatures: sendFamilyCorrespondence.Signatures;
  };
  apiName: 'sendFamilyCorrespondence';
  type: 'action';
  unsanitizedApiName: 'send-family-correspondence';
  osdkMetadata: typeof $osdkMetadata;
}

export const sendFamilyCorrespondence: sendFamilyCorrespondence = {
  apiName: 'sendFamilyCorrespondence',
  type: 'action',
  unsanitizedApiName: 'send-family-correspondence',
  osdkMetadata: $osdkMetadata,
};
