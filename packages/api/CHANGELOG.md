# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.77.0] - 2026-12-23

### Changed

- Sync to new API definitions (version: 2026.12.22.1)
- `PlayQueuesFutureRelationshipUpdateOperation_Payload`: `meta` is now optional

## [0.76.0] - 2026-12-22

### Added

- Schema `UserPlaybackStatesUpdateOperation_ActivePlayer`
- Schema `UserPlaybackStatesUpdateOperation_Payload_Data_Relationships`
- Schema `UserPlaybackStatesUpdateOperation_Player`
- Schema `UserPlaybackStatesUpdateResource409ResponseBody`

### Changed

- Sync to new API definitions (version: 2026.12.21.1)
- `UserPlaybackStatesUpdateOperation_Payload_Data`: added property `relationships`
- `UserPlaybackStatesUpdateOperation_Payload_Data`: `attributes` is now optional

## [0.75.0] - 2026-12-20

### Changed

- Sync to new API definitions (version: 2026.12.19.1)

## [0.74.0] - 2026-12-19

### Changed

- Sync to new API definitions (version: 2026.12.18.1)

## [0.73.0] - 2026-12-17

### Added

- Schema `AlbumsArtistsUpdateMultiDataRelationship409ResponseBody`
- Schema `AlbumsCoverArtUpdateMultiDataRelationship409ResponseBody`
- Schema `AlbumsCreateResource409ResponseBody`
- Schema `AlbumsDeleteResource409ResponseBody`
- Schema `AlbumsItemsUpdateMultiDataRelationship409ResponseBody`
- Schema `AlbumsUpdateResource409ResponseBody`
- Schema `ArtistClaimsAcceptedArtistsUpdateMultiDataRelationship409ResponseBody`
- Schema `ArtistClaimsUpdateResource409ResponseBody`
- Schema `ArtworksCreateResource409ResponseBody`
- Schema `ClientsCreateResource409ResponseBody`
- Schema `ClientsUpdateResource409ResponseBody`
- Schema `CollaborationInviteRedemptionsCreateResource409ResponseBody`
- Schema `CollaborationInvitesCreateResource409ResponseBody`
- Schema `FolderItemsParentUpdateSingleDataRelationship409ResponseBody`
- Schema `FoldersCreateResource409ResponseBody`
- Schema `PriceConfigurationsCreateResource409ResponseBody`
- Schema `ResourceGrantInvitationsCreateResource409ResponseBody`
- Schema `SavedSharesCreateResource409ResponseBody`
- Schema `SharesCreateResource409ResponseBody`
- Schema `TrackSourceFilesCreateResource409ResponseBody`
- Schema `TracksAlbumsUpdateMultiDataRelationship409ResponseBody`
- Schema `TracksArtistsUpdateMultiDataRelationship409ResponseBody`
- Schema `TracksCreateResource409ResponseBody`
- Schema `TracksDeleteResource409ResponseBody`
- Schema `TracksUpdateResource409ResponseBody`
- Schema `UsageRulesCreateResource409ResponseBody`
- Schema `UserCollectionFoldersDeleteResource409ResponseBody`
- Schema `UserReportsCreateResource409ResponseBody`

### Changed

- Sync to new API definitions (version: 2026.12.16.1)

### Removed

- Schema `AlbumsArtistsUpdateMultiDataRelationship400ResponseBody`
- Schema `AlbumsArtistsUpdateMultiDataRelationship403ResponseBody`
- Schema `AlbumsCoverArtUpdateMultiDataRelationship400ResponseBody`
- Schema `AlbumsCoverArtUpdateMultiDataRelationship403ResponseBody`
- Schema `AlbumsCreateResource400ResponseBody`
- Schema `AlbumsCreateResource403ResponseBody`
- Schema `AlbumsDeleteResource400ResponseBody`
- Schema `AlbumsDeleteResource403ResponseBody`
- Schema `AlbumsItemsUpdateMultiDataRelationship400ResponseBody`
- Schema `AlbumsItemsUpdateMultiDataRelationship403ResponseBody`
- Schema `AlbumsUpdateResource400ResponseBody`
- Schema `AlbumsUpdateResource403ResponseBody`
- Schema `AlbumsUpdateResource503ResponseBody`
- Schema `ArtistsUpdateResource400ResponseBody`
- Schema `AtomicOperations405ResponseBody`
- Schema `AtomicOperations406ResponseBody`
- Schema `AtomicOperations415ResponseBody`
- Schema `AtomicOperations422ResponseBody`
- Schema `AtomicOperations503ResponseBody`
- Schema `CatalogSubscriptionProductsPriceConfigurationsReadMultiDataRelationship400ResponseBody`
- Schema `CatalogSubscriptionProductsReadByFilter400ResponseBody`
- Schema `CollaborationInviteRedemptionsCreateResource503ResponseBody`
- Schema `CollaborationInvitesCreateResource400ResponseBody`
- Schema `CollaborationInvitesCreateResource403ResponseBody`
- Schema `CollaborationInvitesCreateResource503ResponseBody`
- Schema `CollaborationInvitesDeleteResource503ResponseBody`
- Schema `Default405ResponseBody`
- Schema `Default406ResponseBody`
- Schema `Default415ResponseBody`
- Schema `Default503ResponseBody`
- Schema `FolderItemsCreateResource400ResponseBody`
- Schema `FolderItemsCreateResource403ResponseBody`
- Schema `FolderItemsCreateResource503ResponseBody`
- Schema `FolderItemsDeleteResource403ResponseBody`
- Schema `FolderItemsDeleteResource503ResponseBody`
- Schema `FolderItemsParentUpdateSingleDataRelationship400ResponseBody`
- Schema `FolderItemsParentUpdateSingleDataRelationship403ResponseBody`
- Schema `FolderItemsParentUpdateSingleDataRelationship503ResponseBody`
- Schema `FoldersCreateResource400ResponseBody`
- Schema `FoldersCreateResource403ResponseBody`
- Schema `FoldersCreateResource503ResponseBody`
- Schema `FoldersDeleteResource400ResponseBody`
- Schema `FoldersDeleteResource403ResponseBody`
- Schema `FoldersDeleteResource503ResponseBody`
- Schema `FoldersUpdateResource400ResponseBody`
- Schema `FoldersUpdateResource403ResponseBody`
- Schema `FoldersUpdateResource503ResponseBody`
- Schema `Idempotency422ResponseBody`
- Schema `PlaylistGenerationSchedulesCreateResource403ResponseBody`
- Schema `PriceConfigurationsCreateResource400ResponseBody`
- …and 36 more

## [0.72.0] - 2026-12-16

### Changed

- Sync to new API definitions (version: 2026.12.15.1)

## [0.71.0] - 2026-12-15

### Changed

- Sync to new API definitions (version: 2026.12.14.3)
- `Albums_Attributes`: added required property `numberOfTrackItems`
- `Albums_Attributes`: added required property `numberOfVideoItems`
- `Tracks_Albums_Resource_Identifier_Meta`: added required property `trackNumber`
- `Tracks_Albums_Resource_Identifier_Meta`: added required property `volumeNumber`
- `Tracks_Attributes`: `key` is now optional
- `Tracks_Attributes`: `keyScale` is now optional

## [0.70.0] - 2026-12-11

### Added

- Endpoint `GET /trackSourceFiles/{id}/relationships/track`
- Endpoint `GET /userFeedItems/{id}/relationships/comment`
- Schema `TrackSourceFiles_Track_Resource_Identifier`
- Schema `TrackSourceFiles_Track_Resource_Identifier_Meta`
- Schema `TrackSourceFiles_Track_Single_Relationship_Data_Document`
- Schema `TrackSourceFiles_Track_Single_Relationship_Object`
- Schema `UserFeedItems_Comment_Single_Relationship_Data_Document`
- Schema `UserFeedItems_Comment_Single_Relationship_Object`

### Changed

- Sync to new API definitions (version: 2026.12.10.1)
- `TrackSourceFiles_Relationships`: added property `track`
- `UserFeedItems_Relationships`: added property `comment`

## [0.69.0] - 2026-12-09

### Added

- Endpoint `GET /editorialPromotions/{id}/relationships/coverArt`
- Endpoint `GET /editorialPromotions/{id}/relationships/subject`
- Schema `EditorialPromotions_Attributes`
- Schema `EditorialPromotions_CoverArt_Multi_Relationship_Data_Document`
- Schema `EditorialPromotions_CoverArt_Multi_Relationship_Object`
- Schema `EditorialPromotions_Relationships`
- Schema `EditorialPromotions_Resource_Object`
- Schema `EditorialPromotions_Subject_Resource_Identifier`
- Schema `EditorialPromotions_Subject_Resource_Identifier_Meta`
- Schema `EditorialPromotions_Subject_Single_Relationship_Data_Document`
- Schema `EditorialPromotions_Subject_Single_Relationship_Object`

### Changed

- Sync to new API definitions (version: 2026.12.08.2)

## [0.68.0] - 2026-12-08

### Added

- Schema `UserRewinds_Attributes`
- Schema `UserRewinds_Resource_Object`

### Changed

- Sync to new API definitions (version: 2026.12.07.2)

## [0.67.0] - 2026-12-06

### Changed

- Sync to new API definitions (version: 2026.12.04.1)

## [0.66.0] - 2026-12-04

### Added

- Endpoint `GET /catalogSubscriptionProducts`
- Endpoint `GET /catalogSubscriptionProducts/{id}/relationships/priceConfigurations`
- Schema `CatalogSubscriptionProductsPriceConfigurationsReadMultiDataRelationship400ResponseBody`
- Schema `CatalogSubscriptionProductsReadByFilter400ResponseBody`
- Schema `CatalogSubscriptionProducts_Attributes`
- Schema `CatalogSubscriptionProducts_Multi_Resource_Data_Document`
- Schema `CatalogSubscriptionProducts_PriceConfigurations_Multi_Relationship_Data_Document`
- Schema `CatalogSubscriptionProducts_PriceConfigurations_Multi_Relationship_Object`
- Schema `CatalogSubscriptionProducts_Relationships`
- Schema `CatalogSubscriptionProducts_Resource_Object`
- Schema `OneTimePriceBilling`
- Schema `PriceBilling`
- Schema `PriceConfigurationsReadByFilter400ResponseBody`
- Schema `PriceConfigurationsReadById400ResponseBody`
- Schema `RecurringPriceBilling`
- Schema `UserFeedItemFolderJoinedDetails`

### Changed

- Sync to new API definitions (version: 2026.12.03.1)
- `Albums_Attributes`: `barcodeId` is now optional
- `PriceConfigurations_Attributes`: added required property `billing`
- `PriceConfigurations_Attributes`: added required property `countryCode`
- `PriceConfigurations_Attributes`: added required property `taxIncluded`
- `StudioHomeMerchTiles_Attributes`: added required property `hasRequiredMerchScopes`
- `Tracks_Attributes`: `isrc` is now optional

## [0.65.0] - 2026-12-02

### Changed

- Sync to new API definitions (version: 2026.12.01.3)

## [0.64.0] - 2026-12-02

### Changed

- Sync to new API definitions (version: 2026.12.01.2)

### Removed

- `Artists_Attributes`: property `ownerAgeRestricted`

## [0.63.0] - 2026-12-01

### Added

- Schema `AcceptedTermsCreateResource409ResponseBody`
- Schema `AlbumsArtistsUpdateMultiDataRelationship400ResponseBody`
- Schema `AlbumsArtistsUpdateMultiDataRelationship403ResponseBody`
- Schema `AlbumsCoverArtUpdateMultiDataRelationship400ResponseBody`
- Schema `AlbumsCoverArtUpdateMultiDataRelationship403ResponseBody`
- Schema `AlbumsCreateResource400ResponseBody`
- Schema `AlbumsCreateResource403ResponseBody`
- Schema `AlbumsDeleteResource400ResponseBody`
- Schema `AlbumsDeleteResource403ResponseBody`
- Schema `AlbumsItemsUpdateMultiDataRelationship400ResponseBody`
- Schema `AlbumsItemsUpdateMultiDataRelationship403ResponseBody`
- Schema `AlbumsUpdateResource400ResponseBody`
- Schema `AlbumsUpdateResource403ResponseBody`
- Schema `AlbumsUpdateResource503ResponseBody`
- Schema `ArtistsCreateResource409ResponseBody`
- Schema `ArtistsUpdateResource400ResponseBody`
- Schema `ArtistsUpdateResource409ResponseBody`
- Schema `ClientCertificatesCreateResource403ResponseBody`
- Schema `ClientCertificatesCreateResource409ResponseBody`
- Schema `ClientCertificatesOwnersReadMultiDataRelationship403ResponseBody`
- Schema `ClientCertificatesReadById403ResponseBody`
- Schema `ClientsCreateResource403ResponseBody`
- Schema `ClientsDeleteResource403ResponseBody`
- Schema `ClientsReadByFilter403ResponseBody`
- Schema `ClientsReadById403ResponseBody`
- Schema `ClientsUpdateResource403ResponseBody`
- Schema `CollaborationInviteRedemptionsCreateResource503ResponseBody`
- Schema `CollaborationInvitesCreateResource400ResponseBody`
- Schema `CollaborationInvitesCreateResource403ResponseBody`
- Schema `CollaborationInvitesCreateResource503ResponseBody`
- Schema `CollaborationInvitesDeleteResource503ResponseBody`
- Schema `ContentClaimsCreateResource409ResponseBody`
- Schema `Default403ResponseBody`
- Schema `FolderItemsCreateResource403ResponseBody`
- Schema `FolderItemsCreateResource409ResponseBody`
- Schema `FolderItemsCreateResource503ResponseBody`
- Schema `FolderItemsDeleteResource403ResponseBody`
- Schema `FolderItemsDeleteResource503ResponseBody`
- Schema `FolderItemsParentUpdateSingleDataRelationship403ResponseBody`
- Schema `FolderItemsParentUpdateSingleDataRelationship503ResponseBody`
- Schema `FoldersCreateResource403ResponseBody`
- Schema `FoldersCreateResource503ResponseBody`
- Schema `FoldersDeleteResource403ResponseBody`
- Schema `FoldersDeleteResource409ResponseBody`
- Schema `FoldersDeleteResource503ResponseBody`
- Schema `FoldersUpdateResource403ResponseBody`
- Schema `FoldersUpdateResource503ResponseBody`
- Schema `LyricsCreateResource409ResponseBody`
- Schema `PlaylistGenerationSchedulesCreateResource409ResponseBody`
- Schema `PlaylistGenerationSchedulesUpdateResource409ResponseBody`
- …and 34 more

### Changed

- Sync to new API definitions (version: 1.10.281)

## [0.62.0] - 2026-11-27

### Added

- Endpoint `GET /albums/{id}/relationships/location`
- Endpoint `GET /folders/{id}/relationships/location`
- Schema `AlbumsCreateOperation_Payload_Data_Relationships_Location`
- Schema `AlbumsCreateOperation_Payload_Data_Relationships_Location_Data`
- Schema `Albums_Location_Single_Relationship_Data_Document`
- Schema `Albums_Location_Single_Relationship_Object`
- Schema `FoldersCreateOperation_Payload_Data_Relationships_Location`
- Schema `FoldersCreateResource400ResponseBody`
- Schema `FoldersLocationIdentifier`
- Schema `Folders_Location_Single_Relationship_Data_Document`
- Schema `Folders_Location_Single_Relationship_Object`

### Changed

- Sync to new API definitions (version: 1.10.277)
- `AlbumsCreateOperation_Payload_Data_Relationships`: added property `location`
- `Albums_Relationships`: added property `location`
- `Artists_Attributes`: added property `ownerAgeRestricted`
- `Artists_Attributes`: added property `ownerAgeRestriction`
- `DynamicPages_Attributes`: added property `title`
- `FoldersCreateOperation_Payload_Data_Relationships`: added property `location`
- `Folders_Relationships`: added property `location`

## [0.61.0] - 2026-11-26

### Changed

- Sync to new API definitions (version: 1.10.269)

### Removed

- Endpoint `PATCH /resourceGrantInvitations/{id}`
- Schema `ResourceGrantInvitationsUpdateOperation_Payload`
- Schema `ResourceGrantInvitationsUpdateOperation_Payload_Data`
- Schema `ResourceGrantInvitationsUpdateOperation_Payload_Data_Attributes`
- Schema `ResourceGrantInvitations_Update_Single_Resource_Data_Document`

## [0.60.0] - 2026-11-25

### Added

- Schema `Top_Level_Included`
- 136 schemas `*_Multi_Relationship_Object`, e.g. `AcceptedTerms_Owners_Multi_Relationship_Object`
- 72 schemas `*_Single_Relationship_Object`, e.g. `AcceptedTerms_Terms_Single_Relationship_Object`

### Changed

- Sync to new API definitions (version: 1.10.267)
- `ArtistStreamsStatistics_SeriesPoint`: added property `followers`
- `Folders_Attributes`: added property `numberOfChildren`

## [0.59.0] - 2026-11-25

### Changed

- Sync to new API definitions (version: 1.10.263)

## [0.58.0] - 2026-11-24

### Changed

- Sync to new API definitions (version: 1.10.260)

## [0.57.0] - 2026-11-19

### Changed

- Sync to new API definitions (version: 1.10.258)
## [0.56.0] - 2026-10-30

### Changed

- Sync to new API definitions (version: 1.10.218)

## [0.55.0] - 2026-10-29

### Changed

- Sync to new API definitions (version: 1.10.217)

## [0.54.1] - 2026-10-28

### Added

- Export the OpenAPI document used to generate the client types as `@tidal-music/api/openapi.json` for runtime validation and tooling.

## [0.54.0] - 2026-10-28

### Changed

- Sync to new API definitions (version: 1.10.214)
## [0.53.0] - 2026-10-14

### Changed

- Sync to new API definitions (version: 1.10.169)
## [0.52.0] - 2026-10-09

### Changed

- Sync to new API definitions (version: 1.10.162)
## [0.51.0] - 2026-10-08

### Changed

- Sync to new API definitions (version: 1.10.156)
## [0.50.0] - 2026-10-05

### Changed

- Sync to new API definitions (version: 1.10.149)
## [0.49.0] - 2026-10-02

### Changed

- Sync to new API definitions (version: 1.10.146)

## [0.48.0] - 2026-09-30

### Changed

- Sync to new API definitions (version: 1.10.142)
## [0.47.0] - 2026-09-16

### Changed

- Sync to new API definitions (version: 1.10.133)

## [0.46.0] - 2026-09-15

### Added

- Expose the optional artist `numberOfFollowers` attribute, including zero counts.

### Changed

- Sync to API definitions version 1.10.132, including folders and folder items,
  playlist duplicate handling, and removal of the unused `countryCode` parameter
  from owner and collaborator relationship endpoints.
- Consumers passing those removed query parameters must omit them. Exhaustive
  handling of included resources and playlist skipped-item reasons must account
  for folders, folder items, and `ALREADY_PRESENT`.
- Playlist item insertion metadata now requires `onDuplicates` in the generated
  types because the API schema supplies a default. Existing callers supplying
  metadata should pass `onDuplicates: 'ADD'` to preserve the default behaviour.

## [0.45.1] - 2026-09-14

### Changed

- Republish the API definitions from version 1.10.128 after fixing the release toolchain.

## [0.45.0] - 2026-09-11

### Changed

- Sync to new API definitions (version: 1.10.128)
## [0.44.0] - 2026-08-20

### Changed

- Sync to new API definitions (version: 1.10.104)

### Fixed

- The auth middleware no longer sends an undefined bearer token when the
  credentials provider has no token (logged out, or anonymous with only a
  `clientId`). The request now fails before the round trip rather than coming
  back as an opaque 401
  ([#718](https://github.com/tidal-music/tidal-sdk-web/pull/718)).

## [0.43.0] - 2026-08-15

### Changed

- Sync to new API definitions (version: 1.10.100)

## [0.42.0] - 2026-08-14

### Changed

- Sync to new API definitions (version: 1.10.99)

## [0.41.0] - 2026-08-12

### Changed

- Sync to new API definitions (version: 1.10.97)

## [0.40.0] - 2026-08-12

### Changed

- Sync to new API definitions (version: 1.10.96)

## [0.39.1] - 2026-08-03

### Fixed

- Decode response bodies through the runtime's `Response` implementation before
  buffering them, preventing UTF-8 text corruption in React Native clients.

## [0.39.0] - 2026-07-30

### Changed

- Sync to new API definitions (version: 1.10.79)

## [0.38.0] - 2026-07-29

### Changed

- Sync to new API definitions (version: 1.10.77)
## [0.37.0] - 2026-07-24

### Changed

- Sync to new API definitions (version: 1.10.70)

## [0.36.0] - 2026-07-22

### Changed

- Sync to new API definitions (version: 1.10.69)

## [0.35.0] - 2026-07-20

### Changed

- Sync to new API definitions (version: 1.10.67)
## [0.34.0] - 2026-06-26

### Changed

- Sync to new API definitions (version: 1.10.47)

## [0.33.0] - 2026-06-25

### Changed

- Sync to new API definitions (version: 1.10.44)

## [0.32.0] - 2026-06-25

### Changed

- Sync to new API definitions (version: 1.10.43)

## [0.31.0] - 2026-06-24

### Changed

- Sync to new API definitions (version: 1.10.42)

## [0.30.0] - 2026-06-23

### Changed

- Sync to new API definitions (version: 1.10.39)

## [0.29.0] - 2026-06-18

### Added

- HTTP retry mechanism for read-only (GET/HEAD/OPTIONS) requests. Transient
  failures (HTTP 429/5xx, network errors and read timeouts) are retried with
  per-category exponential backoff and jitter, and requests now use a 10s read
  timeout. Configurable via the new optional `retryOptions` parameter of
  `createAPIClient` (pass `{ enabled: false }` to opt out).

## [0.28.0] - 2026-06-13

### Changed

- Sync to new API definitions (version: 1.10.33)
## [0.27.0] - 2026-06-11

### Changed

- Sync to new API definitions (version: 1.10.32)
## [0.26.0] - 2026-06-06

### Changed

- Sync to new API definitions (version: 1.10.26)
## [0.25.0] - 2026-05-15

### Changed

- Sync to new API definitions (version: 1.9.5)

## [0.24.1] - 2026-05-13

### Fixed

- Published `.d.ts` files now use explicit `.js` extensions on relative imports so the types resolve correctly under TypeScript's `"moduleResolution": "NodeNext"`/`"Node16"`. Previously `components` (and other re-exports) silently degraded to an error type for NodeNext consumers ([#633](https://github.com/tidal-music/tidal-sdk-web/issues/633)).
- Reordered the `package.json` `"exports"` so the `"types"` condition precedes `"import"`, ensuring TypeScript resolves types via the primary condition rather than a fallback (TS#50762).
- Removed an accidental `@tidal-music/api` self-dependency from the published `package.json` (originated from a `workspace:*` entry).

## [0.24.0] - 2026-05-09

### Changed

- Sync to new API definitions (version: 1.9.3)
## [0.23.0] - 2026-05-01

### Changed

- Sync to new API definitions (version: 1.7.1)

## [0.22.0] - 2026-04-28

### Changed

- Sync to new API definitions (version: 1.7.0)

## [0.21.0] - 2026-04-22

### Changed

- Sync to new API definitions (version: 1.6.1)
## [0.20.0] - 2026-04-10

### Changed

- Sync to new API definitions (version: 1.4.17)

## [0.19.0] - 2026-04-09

### Fixed

- Set openapi-fetch `querySerializer.allowReserved` so JSON:API query parameters (comma-separated `include` paths, `page[cursor]`, etc.) are not over-encoded.

## [0.18.0] - 2026-04-01

### Changed

- Sync to new API definitions (version: 1.4.15)

## [0.17.0] - 2026-03-31

### Changed

- Sync to new API definitions (version: 1.4.14)
## [0.16.0] - 2026-03-27

### Changed

- Sync to new API definitions (version: 1.4.12)

## [0.15.0] - 2026-03-26

### Changed

- Sync to new API definitions (version: 1.4.11)

## [0.14.0] - 2026-03-24

### Changed

- Sync to new API definitions (version: 1.4.8)

## [0.13.0] - 2026-03-20

### Changed

- Sync to new API definitions (version: 1.4.5)

## [0.12.0] - 2026-03-19

### Changed

- Sync to new API definitions (version: 1.4.4)

## [0.11.0] - 2026-03-18

### Changed

- Sync to new API definitions (version: 1.4.0)

## [0.10.0] - 2026-03-17

### Changed

- Sync to new API definitions (version: 1.3.0)

## [0.9.0] - 2026-03-11

### Changed

- Sync to new API definitions (version: 1.2.3)

## [0.8.0] - 2026-02-10

### Changed

- Expose `baseUrl` in `createAPIClient`
- Sync to new API definitions (version: 1.1.7)

## [0.7.0] - 2025-12-03

### Changed

- Sync to new API definitions (version: 1.0.7)

## [0.6.0] - 2025-10-09

### Changed

- Sync to new API definitions (version: 0.1.85)

## [0.5.0] - 2025-08-13

### Changed

- Sync to new API definitions

## [0.4.0] - 2025-07-09

### Changed

- Sync to new API definitions

## [0.3.0] - 2025-06-17

### Changed

- Sync to new API definitions

## [0.2.0] - 2025-03-12

### Changed

- Update to new single OpenAPI definition file for all API endpoints

## [0.1.0] - 2024-xx-xx

### Changed

- Initial release of joined API types and `fetch` wrapper
