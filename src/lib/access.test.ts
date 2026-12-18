import { canRead, canCreate, telemetryState } from '@/lib/access';
import { MODULES } from '@/constants/modules';

interface AccessTestResult { name: string; passed: true }

/** Explicitly invoked checks; no test runner dependency or application side effects. */
export function runAccessTests(): AccessTestResult[] {
 const results: AccessTestResult[] = [];
 const check = (name: string, actual: unknown, expected: unknown) => {
  if (!Object.is(actual, expected)) {
   throw new Error(`${name}: expected ${String(expected)}, received ${String(actual)}`);
  }
  results.push({ name, passed: true });
 };
 const audit = MODULES.find(module => module.key === 'audit')!;
 const pharmacy = MODULES.find(module => module.key === 'pharmacy')!;
 const doctors = MODULES.find(module => module.key === 'doctors')!;
 check('Unauthenticated audit access is denied', canRead(audit, false, 'admin'), false);
 check('Patient audit access is denied', canRead(audit, true, 'patient'), false);
 check('Administrator audit access is allowed', canRead(audit, true, 'admin'), true);
 check('Patients cannot create medicines', canCreate(pharmacy, true, 'patient'), false);
 check('Pharmacists can create medicines', canCreate(pharmacy, true, 'pharmacist'), true);
 check('Verified doctor catalog is public', canRead(doctors, false, 'patient'), true);
 const now = Date.now();
 check('Missing telemetry is stale', telemetryState(null, now), 'Signal lost');
 check('Invalid telemetry is stale', telemetryState('invalid', now), 'Signal lost');
 check('Future telemetry is rejected', telemetryState(new Date(now + 1000).toISOString(), now), 'Signal lost');
 check('Telemetry older than sixty seconds is stale', telemetryState(new Date(now - 60001).toISOString(), now), 'Signal lost');
 check('Sixty-second boundary remains verified', telemetryState(new Date(now - 60000).toISOString(), now), 'Verified signal');
 return results;
}
