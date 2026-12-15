import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArmpProcurementGate } from './ArmpProcurementGate.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EprocurementSubmission {
  export type PropertyKeys =
    | 'bidAmount'
    | 'createdAt'
    | 'decreeReference'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEligible'
    | 'submissionId'
    | 'submittedAt'
    | 'tenderReference'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly subjectGates: ArmpProcurementGate.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BidAmount'
     */
    readonly bidAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecreeReference'
     */
    readonly decreeReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEligible'
     */
    readonly isEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionId'
     */
    readonly submissionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderReference'
     */
    readonly tenderReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EprocurementSubmission, EprocurementSubmission.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EprocurementSubmission.Props = keyof EprocurementSubmission.Props,
  > = $Osdk.Instance<EprocurementSubmission, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EprocurementSubmission.Props = keyof EprocurementSubmission.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EprocurementSubmission extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EprocurementSubmission';
  primaryKeyApiName: 'submissionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EprocurementSubmission.ObjectSet;
    props: EprocurementSubmission.Props;
    linksType: EprocurementSubmission.Links;
    strictProps: EprocurementSubmission.StrictProps;
    requiredProps: 'submissionId';
    apiName: 'EprocurementSubmission';
    description: 'A tender or procurement submission filed through the Comores Marchés Publics e-procurement system (décret n°23-080/PR du 15 août 2023).';
    displayName: 'E-Procurement Submission';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      subjectGates: $ObjectMetadata.Link<ArmpProcurementGate, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'submissionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BidAmount'
       */
      bidAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecreeReference'
       */
      decreeReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEligible'
       */
      isEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionId'
       */
      submissionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderReference'
       */
      tenderReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EprocurementSubmission';
    status: 'ACTIVE';
    titleProperty: 'submissionId';
    type: 'object';
    visibility: undefined;
  };
}

export const EprocurementSubmission = {
  type: 'object',
  apiName: 'EprocurementSubmission',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'submissionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EprocurementSubmission',
  },
} satisfies EprocurementSubmission & { internalDoNotUseMetadata: { rid: string } } as EprocurementSubmission;
