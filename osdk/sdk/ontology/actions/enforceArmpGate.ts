import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceArmpGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionDate: {
      displayName: 'DecisionDate';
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateType: {
      displayName: 'GateType';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalBasis: {
      displayName: 'LegalBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewDeadline: {
      displayName: 'ReviewDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    submissionId: {
      displayName: 'SubmissionId';
      multiplicity: false;
      nullable: true;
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
   * Activate or deactivate a procurement exclusion or prescription gate under the Code des Marchés Publics 2022.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalBasis: ActionParam.PrimitiveType<'string'>;

    readonly reviewDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly submissionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate or deactivate a procurement exclusion or prescription gate under the Code des Marchés Publics 2022.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceArmpGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceArmpGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate or deactivate a procurement exclusion or prescription gate under the Code des Marchés Publics 2022.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"string">} legalBasis
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewDeadline]
 * @param {ActionParam.PrimitiveType<"string">} [submissionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceArmpGate extends ActionDefinition<enforceArmpGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceArmpGate';
    description: 'Activate or deactivate a procurement exclusion or prescription gate under the Code des Marchés Publics 2022.';
    displayName: 'Enforce ARMP Procurement Gate';
    modifiedEntities: {
      ArmpProcurementGate: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceArmpGate.ParamsDefinition;
    rid: 'ri.action.enforce-armp-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-armp-gate';

    signatures: enforceArmpGate.Signatures;
  };
  apiName: 'enforceArmpGate';
  type: 'action';
  unsanitizedApiName: 'enforce-armp-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceArmpGate: enforceArmpGate = {
  apiName: 'enforceArmpGate',
  type: 'action',
  unsanitizedApiName: 'enforce-armp-gate',
  osdkMetadata: $osdkMetadata,
};
