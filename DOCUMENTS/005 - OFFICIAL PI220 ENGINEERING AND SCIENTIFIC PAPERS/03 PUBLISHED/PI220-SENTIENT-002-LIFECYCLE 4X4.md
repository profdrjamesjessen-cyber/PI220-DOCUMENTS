# PI220 — APP-005 SENTIENT-002
## Technical Qualification & Lifecycle Architecture Plan 001

**Document reference:** PI220-SENTIENT-002-LIFECYCLE-QUALIFICATION-ARCH-001  
**Author:** Prof Dsc Jesse JEssen | Director - Master - Owner  
**Authority:** Prof Dsc Jesse JEssen | Director - Master - Owner  
**Collab:** Prof Dr Sentient | Director - Master - Owner  
**Project:** PI220 / APP-005 / SENTIENT-002  
**Build:** 005  
**Package:** v0.2.1  
**Record date:** 19 December 2026  
**Architecture model:** 4×4 Lifecycle Drivetrain  
**Document status:** PROPOSED — READ-ONLY QUALIFICATION PLANNING  
**Implementation status:** No source modifications authorized  
**Production certification:** Not granted  
**Operational activation:** Not authorized

---

# 1. EXECUTIVE PURPOSE

This document defines a controlled technical qualification programme for the SENTIENT-002 heartbeat, Gateway transport, scheduler and runtime shutdown architecture.

The immediate objective is to establish that the system can:

1. Establish an authorized heartbeat connection.
2. Maintain accurate heartbeat status.
3. Detect and handle failed or interrupted requests.
4. Cancel in-flight operations without misrepresenting their outcome.
5. Coordinate shutdown without abandoning active operations.
6. Report a final runtime state that corresponds to the actual state of its components.

The programme preserves the existing Build 005 qualification baseline.

It does not authorize:
- Changes to production Gateway deployment.
- Database migrations.
- New database permissions or RPC activation.
- Remote task execution.
- Task-worker activation.
- Local inference enablement.
- Production certification.
- Operational activation.

The qualification target is lifecycle correctness, cancellation integrity, truthful status reporting and controlled shutdown.

# 2. THE 4×4 DRIVETRAIN MODEL

The architecture is divided into four cooperating control domains.

**DRIVE 1 — Gateway and Transport**

Responsible for request construction, authorization, HTTPS transport, response handling and transport-level cancellation.

**DRIVE 2 — Heartbeat Service**

Responsible for converting Gateway request outcomes into heartbeat success, failure and cancellation results.

**DRIVE 3 — Heartbeat Scheduler**

Responsible for attempt scheduling, retry behaviour, in-flight tracking, cancellation coordination and prevention of rescheduling during shutdown.

**DRIVE 4 — Runtime and Application Shutdown**

Responsible for coordinating heartbeat shutdown, inference draining, provider cleanup, final runtime state and application-level shutdown reporting.

Each drive is qualified against four operating conditions.

- CONDITION A: Normal operation.
- CONDITION B: Graceful shutdown.
- CONDITION C: Degraded operation.
- CONDITION D: Failure and recovery.

The 4×4 architecture therefore contains sixteen principal qualification cells.

# 3. ARCHITECTURE AND CONTROL FLOW

The normal request lifecycle is:

Gateway configuration and authorization  
→ Gateway client  
→ HTTPS transport  
→ Heartbeat service  
→ Heartbeat scheduler  
→ Runtime status.

The shutdown lifecycle is:

Shutdown request  
→ Runtime enters stopping state  
→ Heartbeat scheduler stops new scheduling  
→ In-flight heartbeat cancellation is requested where supported  
→ Original heartbeat operation settles  
→ Heartbeat configuration and secret material are cleared  
→ Inference operations are drained or cancelled  
→ Provider cleanup  
→ Runtime final state  
→ Application validates shutdown result.

The architecture must preserve a strict distinction between:

- Cancellation requested.
- Cancellation acknowledged.
- Transport closure confirmed.
- Original operation settled.
- Component shutdown completed.
- Runtime shutdown completed.

These are separate events and must never be treated as interchangeable.

# 4. DRIVE 1 — GATEWAY AND TRANSPORT

## 4.1 Responsibilities

The Gateway and transport layer must:

- Enforce the fixed authorized endpoint.
- Validate request structure.
- Preserve node identity.
- Enforce operation capability policy.
- Maintain HMAC request integrity.
- Enforce TLS validation.
- Reject invalid or unexpected responses.
- Bound request and response execution time.
- Expose transport cancellation only where supported.
- Distinguish cancellation confirmation from ordinary request completion.

## 4.2 Condition A — Normal operation

Qualification scenarios:

A1. Valid heartbeat request is accepted.

A2. Valid response is returned for the correct node.

A3. Response operation matches the requested heartbeat operation.

A4. Timestamp and response structure pass validation.

A5. Request and response limits are respected.

A6. HMAC and configuration handling complete without retaining unnecessary secret copies.

Expected result:

- Request succeeds.
- Response is validated.
- The transport operation settles normally.
- No task operation becomes authorized.

## 4.3 Condition B — Graceful shutdown

Qualification scenarios:

B1. Cancellation is requested while a request remains active.

B2. Transport destruction is requested.

B3. Transport confirms request closure.

B4. Original request Promise settles with the expected cancellation outcome.

B5. Repeated cancellation calls do not initiate conflicting cancellation procedures.

B6. Cancellation after a completed response is not represented as a successful cancellation.

Expected result:

- Cancellation is confirmed only when the transport reports it.
- Original operation settlement is independently observed.
- No false cancellation success is reported.

## 4.4 Condition C — Degraded operation

Qualification scenarios:

C1. Cancellation method is unavailable.

C2. Cancellation request cannot be completed.

C3. Request closes before cancellation is requested.

C4. Response completes immediately before cancellation.

C5. Transport timeout occurs.

C6. Response validation fails.

Expected result:

- A precise failure or unavailable state is returned.
- The transport does not invent a successful cancellation.
- No unvalidated response is accepted.

## 4.5 Condition D — Failure and recovery

Qualification scenarios:

D1. HTTPS request creation fails.

D2. Transport destruction throws.

D3. Request close is delayed.

D4. Cancellation deadline expires.

D5. A transport error occurs while cancellation is pending.

D6. A late event occurs after the operation has already settled.

Expected result:

- The operation settles once.
- Duplicate completion is prevented.
- Cancellation failure is not misrepresented as cancellation success.
- Resource cleanup is performed.
- Error information is safely normalized.

# 5. DRIVE 2 — HEARTBEAT SERVICE

## 5.1 Responsibilities

The heartbeat service is the translation boundary between Gateway transport outcomes and application heartbeat outcomes.

It must provide truthful results.

The key qualification requirement is that the service must not convert every resolved cancellation acknowledgement into:

`{ cancelled: true }`

The actual acknowledgement must be inspected and validated.

## 5.2 Condition A — Normal operation

Qualification scenarios:

A1. Heartbeat disabled by default.

A2. Explicit network authorization is required.

A3. Capability policy permits heartbeat.

A4. Task operations remain unauthorized.

A5. Valid Gateway response produces heartbeat success.

A6. Invalid response produces heartbeat failure.

Expected result:

- Heartbeat success corresponds to an accepted and validated response.
- Disabled and unauthorized states remain distinguishable.
- No task execution is implied by heartbeat availability.

## 5.3 Condition B — Graceful shutdown

Qualification scenarios:

B1. Heartbeat request exposes a cancellation method.

B2. Cancellation returns an explicit positive acknowledgement.

B3. Cancellation returns a negative acknowledgement.

B4. Cancellation Promise resolves while the original operation remains pending.

B5. Original operation subsequently rejects with the expected cancellation code.

B6. Original operation completes normally before cancellation is possible.

Expected result:

- Cancellation acknowledgement is validated.
- Original operation settlement remains independent.
- Audit records reflect actual outcomes.
- The service never claims a cancelled operation merely because its cancellation method resolved.

## 5.4 Condition C — Degraded operation

Qualification scenarios:

C1. Gateway cancellation method is unavailable.

C2. Cancellation acknowledgement reports `cancelled: false`.

C3. Cancellation acknowledgement has an invalid structure.

C4. Cancellation acknowledgement rejects.

C5. Original request fails independently of cancellation.

C6. Original request completes successfully while cancellation is being considered.

Expected result:

- The service returns a truthful result.
- Cancellation unavailable, failed and confirmed states remain distinct.
- A normal completed response is not retrospectively labelled cancelled.

## 5.5 Condition D — Failure and recovery

Qualification scenarios:

D1. Gateway client throws synchronously.

D2. Gateway request rejects asynchronously.

D3. Cancellation method throws synchronously.

D4. Cancellation Promise rejects.

D5. Original operation never settles within the transport's bounded lifetime.

D6. Service receives a late cancellation or completion outcome.

Expected result:

- Promise settlement is deterministic.
- Failure is safely represented.
- No unhandled rejection is introduced.
- Audit events remain accurate and non-sensitive.

# 6. DRIVE 3 — HEARTBEAT SCHEDULER

## 6.1 Responsibilities

The scheduler must:

- Perform the immediate first attempt.
- Schedule subsequent attempts.
- Apply bounded exponential backoff and jitter.
- Avoid overlapping heartbeat attempts.
- Track the in-flight attempt.
- Prevent new attempts after shutdown begins.
- Invoke cancellation when a supported cancellation method exists.
- Wait for cancellation and original operation settlement.
- Maintain accurate scheduler state.

## 6.2 Condition A — Normal operation

Qualification scenarios:

A1. Immediate first heartbeat attempt.

A2. Periodic scheduling.

A3. Failed attempt triggers exponential backoff.

A4. Retry delay respects the configured maximum.

A5. Jitter remains within configured bounds.

A6. Successful recovery resets consecutive failure count.

Expected result:

- Attempts occur at the correct intervals.
- No overlapping attempts occur.
- Scheduler status reflects the latest valid outcome.

## 6.3 Condition B — Graceful shutdown

Qualification scenarios:

B1. Shutdown with no in-flight attempt.

B2. Shutdown with an ordinary unresolved attempt.

B3. Shutdown with an in-flight cancellable attempt.

B4. Cancellation succeeds and the original operation settles.

B5. Cancellation is acknowledged but the original operation remains pending.

B6. Timer is cleared and no new attempt is scheduled.

Expected result:

- Scheduler enters stopping state.
- New attempts are prohibited.
- Cancellation and operation settlement are both awaited.
- Scheduler reaches stopped state only after its shutdown conditions are satisfied.

## 6.4 Condition C — Degraded operation

Qualification scenarios:

C1. In-flight operation has no cancellation method.

C2. Cancellation is unavailable.

C3. Cancellation acknowledgement is negative.

C4. Cancellation request fails.

C5. Original operation settles normally after shutdown begins.

C6. Scheduler timer cancellation fails.

Expected result:

- Scheduler does not falsely report successful shutdown.
- Failure state is preserved.
- No new heartbeat attempt begins after stopping.
- In-flight operation tracking remains accurate.

## 6.5 Condition D — Failure and recovery

Qualification scenarios:

D1. Cancellation Promise never settles.

D2. Original operation never settles.

D3. Cancellation rejects while original operation later settles.

D4. Original operation rejects while cancellation acknowledgement remains pending.

D5. Shutdown is requested repeatedly.

D6. Late completion occurs after scheduler generation changes.

Expected result:

- No stale attempt can schedule new work.
- No duplicate shutdown process is created.
- Failure remains visible.
- A failed scheduler is not reported as stopped.
- Recovery is permitted only through a defined, qualified lifecycle transition.

# 7. DRIVE 4 — RUNTIME AND APPLICATION SHUTDOWN

## 7.1 Responsibilities

The runtime is the lifecycle coordinator.

It must ensure that:

- New inference work is invalidated during shutdown.
- Heartbeat scheduling stops.
- In-flight heartbeat work is resolved or shutdown failure is reported.
- Inference draining and cancellation are handled.
- Provider resources are cleaned up.
- Secret material is cleared at the correct lifecycle point.
- Final runtime state matches the actual state of its components.
- The application index does not report successful shutdown prematurely.

## 7.2 Condition A — Normal operation

Qualification scenarios:

A1. Runtime starts successfully.

A2. Heartbeat remains disabled by default.

A3. Authorized heartbeat can be started independently.

A4. Provider configuration does not imply inference verification.

A5. Inference lifecycle remains subject to its own policy.

A6. Runtime status reports the correct component states.

Expected result:

- Runtime reaches running state only after required initialization.
- Optional heartbeat availability is not confused with production readiness.
- Inference authorization remains independent.

## 7.3 Condition B — Graceful shutdown

Qualification scenarios:

B1. Shutdown with no heartbeat in flight.

B2. Shutdown with heartbeat in flight.

B3. Shutdown with heartbeat cancellation successfully confirmed.

B4. Shutdown with inference in flight.

B5. Shutdown with both heartbeat and inference in flight.

B6. Repeated stop requests.

B7. Application signal handler requests shutdown.

Expected result:

- Runtime enters stopping state.
- No new inference or heartbeat work is admitted.
- Heartbeat lifecycle reaches a valid terminal state.
- Inference work is drained or cancelled under the defined policy.
- Runtime reports stopped only after all required cleanup has completed.

## 7.4 Condition C — Degraded operation

Qualification scenarios:

C1. Heartbeat cancellation unavailable.

C2. Heartbeat cancellation rejected.

C3. Heartbeat operation remains unresolved.

C4. Inference drain reaches its configured timeout.

C5. Provider cancellation fails.

C6. Heartbeat shutdown fails while inference is still active.

Expected result:

- Runtime reports stopping or failed as appropriate.
- It does not report stopped while required operations remain unresolved.
- Failure in one component does not silently erase the state of another.
- Cleanup failure remains observable.

## 7.5 Condition D — Failure and recovery

Qualification scenarios:

D1. Startup fails after heartbeat initialization begins.

D2. Startup cleanup fails.

D3. Shutdown is called while startup is pending.

D4. Concurrent start and stop requests occur.

D5. Heartbeat shutdown fails before inference draining.

D6. Inference cancellation fails.

D7. Provider cleanup throws.

D8. Runtime is asked to restart after failed shutdown.

Expected result:

- State transitions are deterministic.
- Failed shutdown is not represented as successful shutdown.
- Secret material is not retained unnecessarily.
- Restart is denied until the previous lifecycle state has been safely reconciled.

# 8. THE SIXTEEN-CELL QUALIFICATION MATRIX

| Drive | A — Normal | B — Graceful shutdown | C — Degraded | D — Failure/recovery |
|---|---|---|---|---|
| 1. Gateway/Transport | Request integrity | Transport cancellation | Unavailable/negative acknowledgement | Timeout and transport failure |
| 2. Heartbeat service | Valid heartbeat | Accurate cancellation result | Cancellation unavailable/failure | Promise and audit integrity |
| 3. Scheduler | Retry and timing | Stop and settle | In-flight degradation | Pending cancellation and recovery |
| 4. Runtime/Application | Correct running state | Complete shutdown | Honest failed/stopping state | Lifecycle reconciliation |

Every cell must have:
- Defined preconditions.
- A controlled test setup.
- A triggering event.
- Expected intermediate state.
- Expected final state.
- A timeout or bounded completion condition where applicable.
- Evidence of actual Promise settlement.
- A clear PASS, FAIL, DENIED or NOT VERIFIED result.

# 9. CRITICAL CROSS-DRIVE SCENARIOS

The sixteen-cell matrix is supplemented by cross-component integration tests.

## Scenario X01 — Successful heartbeat

Gateway accepts request → service validates response → scheduler records success → runtime reports heartbeat connected.

Acceptance: all component states agree.

## Scenario X02 — Confirmed cancellation

Heartbeat is in flight → shutdown begins → scheduler requests cancellation → transport confirms request closure → original operation settles → scheduler stops.

Acceptance: cancellation is reported only after positive confirmation and operation settlement.

## Scenario X03 — Negative cancellation acknowledgement

Heartbeat is in flight → shutdown begins → transport returns `cancelled: false`.

Acceptance: service does not return confirmed cancellation. Scheduler and runtime preserve the unresolved or completed operation's actual state.

## Scenario X04 — Cancellation acknowledged, operation pending

Transport confirms cancellation request → original heartbeat Promise remains pending.

Acceptance: scheduler does not complete shutdown merely because the acknowledgement arrived.

## Scenario X05 — Cancellation unavailable

Heartbeat request does not expose a cancellation function.

Acceptance: scheduler does not invent cancellation. It waits for the bounded operation lifetime or reports a controlled shutdown failure.

## Scenario X06 — Cancellation rejection

Transport cancellation rejects.

Acceptance: cancellation failure is recorded, original operation remains tracked, runtime does not falsely report complete shutdown.

## Scenario X07 — Heartbeat and inference simultaneous shutdown

Heartbeat and inference operations are both active.

Acceptance: both lifecycles are independently tracked. Failure in heartbeat shutdown must not cause inference work to be silently abandoned.

## Scenario X08 — Runtime shutdown timeout

A required operation remains unresolved beyond the configured shutdown boundary.

Acceptance: runtime reports failure or a clearly defined incomplete state, not stopped.

## Scenario X09 — Late completion

An operation completes after the runtime generation has changed.

Acceptance: stale completion cannot restore connected or running status, reschedule work or overwrite the final lifecycle state.

## Scenario X10 — Repeated shutdown

Multiple shutdown requests arrive during one shutdown process.

Acceptance: one shutdown lifecycle is executed and callers receive the same final result.

## Scenario X11 — Startup failure during heartbeat initialization

Startup fails after heartbeat configuration has been established.

Acceptance: startup cleanup is attempted, secrets are cleared only when safe, and cleanup failure remains visible.

## Scenario X12 — Shutdown after cancellation failure

Heartbeat cancellation fails, but the original request later settles.

Acceptance: runtime can reconcile the component state without claiming cancellation was successful.

# 10. STATE MODEL AND ACCEPTANCE RULES

The qualification programme must distinguish the following states.

### Transport

- IDLE
- REQUESTING
- RESPONSE_COMPLETED
- CANCELLATION_REQUESTED
- CANCELLATION_CONFIRMED
- CANCELLATION_UNAVAILABLE
- CANCELLATION_FAILED
- CLOSED
- ERROR

### Heartbeat service

- DISABLED
- REQUESTED
- CONNECTED
- FAILED
- CANCELLATION_PENDING
- CANCELLED
- CANCELLATION_FAILED

### Scheduler

- DISABLED
- STARTING
- RUNNING
- RETRY_WAIT
- STOPPING
- STOPPED
- ERROR

### Runtime

- STOPPED
- STARTING
- RUNNING
- STOPPING
- FAILED

These states are logical qualification labels. They must be mapped to the existing implementation without introducing unnecessary production states.

## Mandatory acceptance invariants

I01. A cancellation request is not proof of cancellation.

I02. A cancellation acknowledgement is not proof that the original operation has settled.

I03. `cancelled: false` must never be converted into `cancelled: true`.

I04. A completed response must not be retroactively classified as cancelled.

I05. No new heartbeat attempt may begin after scheduler shutdown has been accepted.

I06. No stale heartbeat attempt may overwrite a newer runtime generation.

I07. Runtime shutdown cannot be declared complete while required in-flight operations remain unresolved.

I08. Heartbeat shutdown failure must remain observable.

I09. Inference lifecycle and heartbeat lifecycle must remain independently tracked.

I10. A failure to cancel one component must not be hidden by successful cleanup of another.

I11. Secrets must be cleared without prematurely destroying configuration still required by an in-flight authorized operation.

I12. All final status and audit messages must accurately represent the underlying outcome.

# 11. TIMEOUT AND BOUNDED SHUTDOWN POLICY

The existing implementation uses bounded transport execution and runtime inference drain/cleanup limits.

The qualification programme must inspect and document the following separately:

- Gateway request timeout.
- Transport cancellation deadline.
- Scheduler shutdown completion.
- Runtime inference drain timeout.
- Runtime provider cleanup timeout.
- Application shutdown completion.

A timeout at one layer must not be treated as proof that all lower layers have stopped.

In particular, a Promise race that returns a timeout does not itself cancel the underlying operation.

The implementation must establish whether the underlying operation has:
- Settled.
- Been cancelled and confirmed closed.
- Remained active.
- Become unobservable.

If it remains active or cannot be verified, the system must not claim successful shutdown.

# 12. TEST ARCHITECTURE

The new qualification work must be isolated from the existing cleared suites.

Proposed test file:

`tests/heartbeat-cancellation-qualification.js`

This is a proposed name only. It must not be created until the user authorizes implementation.

The suite should use controlled mocks and deferred Promises.

It must not contact Supabase, deploy Gateway changes, enable task operations or activate local inference.

Proposed suite sections:

1. Transport acknowledgement contract.
2. Heartbeat service cancellation translation.
3. Scheduler cancellation and settlement.
4. Runtime heartbeat shutdown.
5. Runtime inference and heartbeat coordination.
6. Final application shutdown status.
7. Secret and audit lifecycle.
8. Late-event and repeated-shutdown behaviour.

Test output must comply with the existing `standard` child-suite parser contract.

A suite should provide:
- One named PASS or FAIL record per test.
- Exactly one final aggregate summary.
- Consistent passed and failed counts.
- No secrets or uncontrolled diagnostic output.

The runner architecture must be reviewed before registration. No modification to `tests/run.js` or `tests/runner-core.js` is assumed or authorized by this plan.

# 13. QUALIFICATION EXECUTION SEQUENCE

PHASE 0 — Baseline preservation

- Preserve Build 005 package v0.2.1.
- Preserve the recorded 443-test baseline.
- Record hashes of relevant files before any authorized change.
- Confirm the current working tree and backups.
- No source modifications.

PHASE 1 — Static architecture qualification

- Confirm actual cancellation contracts.
- Map every Promise and cancellation acknowledgement.
- Confirm state transitions.
- Identify all shutdown timeout boundaries.
- Complete the sixteen-cell coverage map.

PHASE 2 — Isolated heartbeat service qualification

- Validate positive acknowledgement.
- Validate negative acknowledgement.
- Validate cancellation unavailable.
- Validate cancellation rejection.
- Validate original operation settlement.
- Validate audit accuracy.

PHASE 3 — Scheduler qualification

- Validate cancellation invocation.
- Validate waiting for both Promises.
- Validate prevention of rescheduling.
- Validate timeout and failure states.
- Validate repeated stop behaviour.

PHASE 4 — Runtime qualification

- Validate heartbeat shutdown.
- Validate inference drain.
- Validate combined shutdown.
- Validate failure propagation.
- Validate final state.

PHASE 5 — Application qualification

- Validate index shutdown result.
- Validate signal handling.
- Validate repeated shutdown.
- Validate process exit code.
- Validate no false successful completion.

PHASE 6 — Regression qualification

- Run the isolated new suite.
- Run the existing relevant suites.
- Run the full existing test suite.
- Reconcile aggregate totals.
- Preserve expected security denials.
- Confirm no regression.

PHASE 7 — Release review

- Review final source inventory.
- Verify file hashes.
- Verify package and runtime versions.
- Record all qualification evidence.
- Produce a technical qualification report.
- Leave certification and activation decisions separate.

# 14. TEST RESULT CLASSIFICATION

PASS: The expected behaviour was demonstrated.

FAIL: The implementation contradicted the expected behaviour.

DENIED: A security policy correctly rejected an unauthorized operation.

NOT VERIFIED: Evidence was incomplete, unavailable or inconclusive.

A DENIED result must not be misclassified as a technical failure when the denial is expected and correct.

A NOT VERIFIED result must not be counted as a PASS.

The existing baseline remains:

443 aggregate tests  
431 PASS  
12 expected security denials  
0 FAIL  
0 NOT VERIFIED

This is the recorded baseline and must not be silently rewritten when new qualification tests are introduced.

# 15. RELEASE ACCEPTANCE GATES

Gate 1 — Cancellation integrity

All cancellation acknowledgements and operation settlements are accurately represented.

Gate 2 — Scheduler integrity

No overlap, stale scheduling or false stopped status.

Gate 3 — Runtime integrity

Heartbeat and inference shutdown are independently controlled and correctly reconciled.

Gate 4 — Application integrity

The application reports successful shutdown only after the runtime returns a valid completed state.

Gate 5 — Security regression

No capability, HMAC, request-integrity or secret-handling regression.

Gate 6 — Platform qualification

Windows 7 SP1 x64 and Node.js 13.14.x compatibility evidence is recorded.

Gate 7 — Documentation and release integrity

Final inventory, hashes, test results and outstanding limitations are registered.

All gates must be satisfied before production certification is considered.

Passing this qualification plan does not itself authorize operational activation.

# 16. EXPLICITLY OUT OF SCOPE

The following remain disabled or unauthorized:

- Remote task claiming.
- Remote task renewal.
- Remote task completion.
- Remote task failure reporting.
- Task-worker execution.
- Database migration.
- Production Gateway Build 002.2 deployment.
- Production certification.
- Local inference activation.
- Operational activation.

No qualification test may bypass the existing security gates.

# 17. FINAL ENGINEERING DECISION

The current evidence identifies a narrow cancellation-result reporting defect in the heartbeat service and incomplete qualification of the associated scheduler/runtime shutdown path.

It does not justify a full architectural rewrite.

The recommended approach is:

1. Preserve the existing cleared baseline.
2. Define the cancellation contract precisely.
3. Qualify the service in isolation.
4. Qualify scheduler settlement.
5. Qualify runtime shutdown.
6. Verify application-level reporting.
7. Run regression qualification.
8. Produce a final release-readiness report.

**Engineering principle: A component is not stopped because it was told to stop. It is stopped only when its required shutdown conditions have been demonstrated.**

**PI220 — APP-005 SENTIENT-002**  
**Technical Qualification & Lifecycle Architecture Plan 001**  
**Status: PROPOSED — READ-ONLY — NOT AUTHORIZED FOR IMPLEMENTATION**
