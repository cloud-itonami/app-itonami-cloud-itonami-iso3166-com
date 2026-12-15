import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileEProcurementSubmission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bidAmount: {
      displayName: 'BidAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decreeReference: {
      displayName: 'DecreeReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionId: {
      displayName: 'SubmissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenderReference: {
      displayName: 'TenderReference';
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
   * Submit a tender bid through the Comores Marchés Publics e-procurement system, triggering eligibility verification.
   */
  export interface Params {
    readonly bidAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decreeReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionId: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenderReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a tender bid through the Comores Marchés Publics e-procurement system, triggering eligibility verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileEProcurementSubmission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileEProcurementSubmission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a tender bid through the Comores Marchés Publics e-procurement system, triggering eligibility verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bidAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decreeReference]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligible]
 * @param {ActionParam.PrimitiveType<"string">} submissionId
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"string">} tenderReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileEProcurementSubmission extends ActionDefinition<fileEProcurementSubmission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileEProcurementSubmission';
    description: 'Submit a tender bid through the Comores Marchés Publics e-procurement system, triggering eligibility verification.';
    displayName: 'File E-Procurement Submission';
    modifiedEntities: {
      EprocurementSubmission: {
        created: true;
        modified: false;
      };
    };
    parameters: fileEProcurementSubmission.ParamsDefinition;
    rid: 'ri.action.file-e-procurement-submission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-e-procurement-submission';

    signatures: fileEProcurementSubmission.Signatures;
  };
  apiName: 'fileEProcurementSubmission';
  type: 'action';
  unsanitizedApiName: 'file-e-procurement-submission';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileEProcurementSubmission: fileEProcurementSubmission = {
  apiName: 'fileEProcurementSubmission',
  type: 'action',
  unsanitizedApiName: 'file-e-procurement-submission',
  osdkMetadata: $osdkMetadata,
};
