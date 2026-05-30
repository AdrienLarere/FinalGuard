/* Source-aware lookup: returns the right DOC + CLAIMS + helpers for the active
   reportSource ('sample' for #results, 'report' for the authed #report flow). */

import { DOC } from './dataDoc';
import {
  CLAIMS, CLAIM_BY_ID, SUMMARY, CATEGORIES, CLAIM_PAGE, claimById, refOf
} from './dataAudit';
import {
  DOC_REPORT, CLAIMS_REPORT, CLAIM_BY_ID_REPORT, SUMMARY_REPORT,
  CATEGORIES_REPORT, CLAIM_PAGE_REPORT, claimByIdReport, refOfReport
} from './dataReport';

export function activeReport(source) {
  if (source === 'report') {
    return {
      DOC: DOC_REPORT,
      CLAIMS: CLAIMS_REPORT,
      CLAIM_BY_ID: CLAIM_BY_ID_REPORT,
      SUMMARY: SUMMARY_REPORT,
      CATEGORIES: CATEGORIES_REPORT,
      CLAIM_PAGE: CLAIM_PAGE_REPORT,
      claimById: claimByIdReport,
      refOf: refOfReport
    };
  }
  return { DOC, CLAIMS, CLAIM_BY_ID, SUMMARY, CATEGORIES, CLAIM_PAGE, claimById, refOf };
}
