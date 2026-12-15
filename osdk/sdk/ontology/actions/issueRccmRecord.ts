import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueRccmRecord {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedDate: {
      displayName: 'IssuedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ohadaActReference: {
      displayName: 'OhadaActReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rccmId: {
      displayName: 'RccmId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tribunalJurisdiction: {
      displayName: 'TribunalJurisdiction';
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
   * Issue or renew a commercial registry record through the Tribunal de Commerce, verifying OHADA compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly ohadaActReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly rccmId: ActionParam.PrimitiveType<'string'>;

    readonly tribunalJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue or renew a commercial registry record through the Tribunal de Commerce, verifying OHADA compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueRccmRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueRccmRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue or renew a commercial registry record through the Tribunal de Commerce, verifying OHADA compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedDate
 * @param {ActionParam.PrimitiveType<"string">} [ohadaActReference]
 * @param {ActionParam.PrimitiveType<"string">} rccmId
 * @param {ActionParam.PrimitiveType<"string">} tribunalJurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueRccmRecord extends ActionDefinition<issueRccmRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueRccmRecord';
    description: 'Issue or renew a commercial registry record through the Tribunal de Commerce, verifying OHADA compliance.';
    displayName: 'Issue RCCM Record';
    modifiedEntities: {
      RccmRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueRccmRecord.ParamsDefinition;
    rid: 'ri.action.issue-rccm-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-rccm-record';

    signatures: issueRccmRecord.Signatures;
  };
  apiName: 'issueRccmRecord';
  type: 'action';
  unsanitizedApiName: 'issue-rccm-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueRccmRecord: issueRccmRecord = {
  apiName: 'issueRccmRecord',
  type: 'action',
  unsanitizedApiName: 'issue-rccm-record',
  osdkMetadata: $osdkMetadata,
};
