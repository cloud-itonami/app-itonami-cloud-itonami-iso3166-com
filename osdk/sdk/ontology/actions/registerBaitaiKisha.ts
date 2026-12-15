import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBaitaiKisha {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capitalAmount: {
      displayName: 'CapitalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: true;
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isForeignOwned: {
      displayName: 'IsForeignOwned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rccmId: {
      displayName: 'RccmId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sectorCode: {
      displayName: 'SectorCode';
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
   * Create a new company entity record in the ANPI registration system, validating sector code and capital requirements.
   */
  export interface Params {
    readonly capitalAmount: ActionParam.PrimitiveType<'double'>;

    readonly caseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isForeignOwned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly rccmId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sectorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new company entity record in the ANPI registration system, validating sector code and capital requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBaitaiKisha.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBaitaiKisha.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new company entity record in the ANPI registration system, validating sector code and capital requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capitalAmount
 * @param {ActionParam.PrimitiveType<"string">} [caseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isForeignOwned]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} [rccmId]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} [sectorCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBaitaiKisha extends ActionDefinition<registerBaitaiKisha.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBaitaiKisha';
    description: 'Create a new company entity record in the ANPI registration system, validating sector code and capital requirements.';
    displayName: 'Register Baitai Kisha';
    modifiedEntities: {
      BaitaiKisha: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBaitaiKisha.ParamsDefinition;
    rid: 'ri.action.register-baitai-kisha';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-baitai-kisha';

    signatures: registerBaitaiKisha.Signatures;
  };
  apiName: 'registerBaitaiKisha';
  type: 'action';
  unsanitizedApiName: 'register-baitai-kisha';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBaitaiKisha: registerBaitaiKisha = {
  apiName: 'registerBaitaiKisha',
  type: 'action',
  unsanitizedApiName: 'register-baitai-kisha',
  osdkMetadata: $osdkMetadata,
};
