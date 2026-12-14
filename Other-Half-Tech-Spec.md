# The Other Half of the Confusion Matrix

**SPARKTACUS · Technical specification 1.0 · December 13, 2026**  
Proposed public research project · /the-other-half/ · Initial case study in data engineering

> “We only hire the best.” Best at getting through the interview, doing the work, or getting credit for it?

## 1. Product decision

Build a browser-based experiment in which visitors hire a fixed number of synthetic engineers, inspect the evidence available to a hiring manager, then reveal the missing outcomes. Give them a second surprise. **Keep the people and their work identical and change who evaluates it.** Let visitors see which hiring decisions now look like mistakes.

The first reveal illustrates selective labels [1]. The second illustrates a problem even a complete dataset cannot fix. A review can measure skill, visibility, adherence to procedure, a manager’s preferences and the strength of a comparison group all at once [2]. A model can predict that review accurately while rewarding behavior the organization would prefer to discourage.

Primary users are engineering managers, candidates and researchers. The public deliverable is a replayable lesson with a methods page, downloadable scenarios and a discussion prompt. No real applicant scoring, employer leaderboard, diagnosis inference or automated employment decisions. No assertion that a particular rejection was mistaken.

### Questions and evidence

| Question | Primary comparison | What the result can establish |
|---|---|---|
| Who was overlooked? | Selected versus unselected candidates against a specified work threshold | Simulated missed talent. In a volunteer study, disagreement between two assessments |
| Was it luck? | Repeat an interview with the same person, skill and pool, varying the question and rater | Sensitivity to specified sources of chance |
| Was the format a barrier? | Private work plus explanation versus observed work with narration | A format effect. Disability-specific differences require voluntary data and adequate precision |
| Who gets credit? | Same work packet, different disclosure or third-party commentary | Effect of framing on ratings under random assignment |
| Who flourishes here? | Change resources, obligations and incentives before work begins | Context-dependent contribution under declared assumptions |
| What does the organization optimize? | Compare selection policies against work, rating, team and career outcomes | Where the preferred policy changes with the goal |

## 2. Define success before predicting it

Start with an incident. A nightly ledger job duplicates transactions on retry. An engineer detects it, discloses their own faulty assumption, stops the load, reconciles the affected records and writes a regression test. Another team later uses that test to avoid a repeat. A manager may see a prevented loss, an admission of error, an unscheduled delay or a missed approval. All four observations can concern the same event.

Use a vector of outcomes, with a named evaluator, time horizon, unit and evidence source for each. A person can succeed on several dimensions and struggle on others. Never silently average them.

| Outcome | Evidence and timing | Failure mode and control |
|---|---|---|
| Technical work | Blinded task rubric at submission. For a partner study, sample work at months 3 and 6 | Complexity and opportunity differ. Match role, task difficulty and access to resources |
| Team benefit | Verification by a second engineer, handoff quality, shared fixes, recurrence per comparable deployment over 90 days | Prevention is hard to observe. Record opportunities and attribution confidence. Keep team outcomes at team level |
| Process reliability | Required controls completed, traceable decisions, justified exceptions and delay | Separate protective controls from redundant administrative steps. Count both cost and avoided harm |
| Recognition | Independent manager and peer scores before calibration, final rating and rank at review | Visibility, hearsay and rater severity. Retain disagreement and original scores |
| Career outcome | Promotion eligibility, promotion, pay movement, voluntary exit, layoff or dismissal by month 12 | Availability of positions, tenure rules and forced exits. Record competing events and incomplete follow-up |
| Employee experience | Voluntary reports of safety raising problems, workload, autonomy and desire to stay at months 3, 6 and 12 | Retaliation concerns and attrition. Separate collection from supervisors and report response rates |

### Reference criterion for the first release

Use a fixed synthetic work standard so the visitor can change appraisal rules without moving the benchmark. In the later work-sample pilot, use two independent reviewers blinded to identity, interview scores, self-assessment and hiring decisions. Score each dimension from 0 to 4. Anchor 0 to absent or harmful evidence, 2 to partial or fragile execution and 4 to verified execution. Use 1 and 3 for intermediate evidence.

| Dimension | Weight | Example of a 4 on the ledger task |
|---|---:|---|
| Correctness | 35% | Reconciles counts and amounts under duplicate inputs and retries |
| Reliability | 25% | Demonstrates idempotent replay and tests failure paths |
| Judgment | 20% | Identifies uncertainty, estimates impact and documents safe recovery tradeoffs |
| Handoff | 20% | Another engineer can run and verify the recovery using the notes |

Compute W = 25 × weighted mean of the four dimension scores. Average reviewers per dimension. A spread of 2 or more points triggers a blinded third review and the median of three for that dimension. Preserve original scores. Missing evidence due to a broken test environment is unscorable. Default pass is W ≥ 75 and correctness ≥ 3. Sweep thresholds 65, 75 and 85. These are design choices to validate with practitioners. A work sample is a proxy for contribution [3], never the final truth about a person.

For recognition, separately display raw rating ≥ 75, final category and top-quintile membership. For career outcomes display event rates among eligible people with sufficient follow-up. Do not label departure a failure. Show the continuous distributions alongside every binary cutoff.

## 3. Model the workplace explicitly

Two controls must remain independent. **Change the review** freezes all work and varies the evidence and scoring rule. **Change the workplace** permits assignments, time costs, resources, collaboration and behavior to change. Only the first isolates evaluation effects. A third control, **change the interview**, freezes potential work and reselects the cohort.

| Workplace setting | What might help the worker | What to vary and what might overturn the hypothesis |
|---|---|---|
| Procedure-heavy | Traceability, patience, navigating approvals, knowing when to escalate | Cross required safeguards with redundant steps. Credit fewer incidents separately from hours lost. Documentation may improve both work and ratings [4] |
| Reputation-driven | Visibility, sponsors, credit attribution, access to rebuttal | Hold the artifact fixed. Add unverified criticism, remove it, or supply a correction. Check whether raters discount unsupported information [5] |
| Internal competition | Personal ownership, strategic visibility, guarding time or withholding help | Vary individual versus shared rewards and whether obstruction is possible. Track own output and team losses separately. Competition may also increase effort [6] |
| Forced distribution | Relative standing, assignment to a weaker peer group, individual metrics | Change the comparison pool and quota with the same absolute work. A mechanically lower rank says nothing about deterioration |
| Learning-oriented | Early disclosure, calibrated confidence, sharing fixes, constructive challenge | Vary management response and remediation quality. Test whether candor improves outcome, rating, both or neither [7] |

Allow settings to coexist. Avoid treating a culture as a personality type or a claim about a named firm. Distinguish an ordinal ranking from a quota requiring someone to receive a low category. Do not equate a poor review with malicious intent.

### Honesty, self-awareness and confidence

Treat these as separate research questions. An accurate self-assessment can be confidently positive. Someone who understates their skill can be poorly calibrated. Silence alone cannot establish dishonesty.

- **Calibration**. Before revealing test outcomes, ask for the probability of passing each predefined check. Calculate mean squared error between probability and observed pass indicator (Brier score, lower is better). Also report mean signed error to distinguish underestimation from overestimation. Require repeated checks and show uncertainty. This measures forecasting within the task, a narrow proxy for self-awareness.
- **Disclosure**. Record whether and when a known, independently documented issue was voluntarily reported. Establish awareness and an opportunity to report before coding an omission. Use fictional cases for deliberate concealment.
- **Voice**. Code challenging a decision separately from admitting a mistake and separately from tone. Speaking up can elicit different reactions depending on its form [7].
- **Reputation**. Record source, corroboration, opportunity to respond and whether later corrections reached the reviewer. Use fictional statements. No collection of accusations about identifiable employees.
- **Self-presentation**. Compare factual claims to the same evidence packet. Test confidence wording separately from actual correctness. Research on self-promotion motivates this distinction [8].

Primary contrast for the disclosure study is the difference in mean appraisal points for proactive versus prompted acknowledgment of the same issue, within each environment. The interaction is the difference between those contrasts across environments. Report signs, intervals and raw scores. A negative contrast supports a penalty for that presentation in that study. It cannot establish that honesty generally damages careers.

### Deterministic acceptance example

Two engineers earn W = 84 and 80, both with correctness 4. Only the first proactively acknowledges a mistake. Set all other effects to zero. Under a six-point disclosure penalty the first receives 78 and the second 80. With a six-point reward the first receives 90 and the second 80. Both meet the work standard in both cases. With one top slot the winner changes. With an absolute review threshold of 75 both still pass. This is a constructed test, with no empirical estimate implied.

## 4. Visitor experience and metrics

1. **Make the claim.** Show “We only hire the best.” Ask visitors to define best and pick a hiring policy, number of seats and work threshold before seeing results.
2. **See what the employer sees.** Display selected outcomes for the chosen criterion. Render both unobserved cells as “Unknown”. Disable recall, false-negative rate and accuracy until the synthetic reveal. For delayed or missing reviews show coverage even among hires.
3. **Reveal the other half.** Unmask simulated potential work for everyone. Show a missed candidate and a correctly rejected candidate selected by a documented rule. Compare with random hiring and the best attainable work score at the same capacity.
4. **Replay the interview.** Show how often the same candidate clears the cutoff. Compare the same question with different raters and the same rater with different questions. Include a stable candidate and one near the boundary.
5. **Change the review.** Keep the work visible while visitors alter incentives, disclosure treatment, hearsay and ranking. Highlight which apparent errors disappear solely because the label changed.
6. **Invite criticism.** Link to the evidence register and export a scenario. Ask “Which outcome would your team defend, and what evidence would make you change it?” Link the LinkedIn article directly to this replay.

### Required calculations

For decision D and named binary criterion Y, rows are selected and rejected, columns are meets and misses. Define TP, FP, FN and TN in that order by row. Return undefined with an explanation for a zero denominator.

- Precision = TP / (TP + FP). Recall = TP / (TP + FN). False-negative rate = 1 − recall. Report counts alongside rates.
- If N people compete for K seats and Q qualify, unavoidable misses = max(0, Q − K). **Avoidable misses** = min(K, Q) − TP. Only use this bound for a fixed criterion independent of the chosen cohort.
- Work regret = mean W of the highest-scoring K minus mean W of the selected K. For random selection the expected mean is the pool mean. Show the distribution across repetitions. A highest-W policy can still neglect team effects.
- Recognition gap = fraction meeting the work standard who miss the recognition standard. Also show the reverse, paired individual rating changes and rank reversals. Avoid subtracting scores on incomparable scales.
- For a ranking among actual hires, rejected people have no rank. Either restrict the analysis to hires or insert each candidate separately into a fixed reference panel. Label the latter hypothetical. Never give every rejected candidate the same actual vacancy.
- For incomplete labels with all K selected outcomes observed and T selected successes, possible missed successes range from 0 to N − K. If T > 0, recall lies between T / (T + N − K) and 1 without additional assumptions. Offer sensitivity curves over the unknown rejected success rate.
- For randomized policy comparisons report paired differences across seeds, Monte Carlo standard errors and simulation percentiles. Keep these distinct from confidence intervals for empirical samples.

**Regression fixture.** With N = 1,000, K = 100 and T = 90, both 10 and 710 missed successes fit the visible data. Precision is 90% in both. Recall is 90% or 11.25%. Both yield 10 avoidable misses. That last result explains why a low recall rate alone is weak evidence of bad hiring at a fixed capacity.

## 5. Simulation contract

All numeric settings here are engineering defaults for illustrations. No estimate comes from a paper unless the parameter register identifies its population, units, transformation and uncertainty. Version the engine, PRNG, dependency lock, rubric and scenario together.

### Reproducible baseline

1. Generate 10,000 candidates and 500 seats, seed 1729. Use independent random streams keyed by seed, component, replicate and synthetic ID. Retain common draws across policy comparisons. Break ties using a seeded permutation independent of score and identity.
2. Draw a general factor G and independent residuals from standard normals. For each work dimension j, set x_j = 0.65G + sqrt(1 − 0.65²) × residual_j. Synthetic dimension score = clip(2.6 + 0.65x_j + context_j, 0, 4). Continuous latent scores approximate averaged work evidence. Baseline context is zero. Calculate W as in §2.
3. Generate separate standardized measures of verbal fluency, visibility, documentation and format sensitivity. Baseline independent. Draw proactive disclosure with probability 0.5 for the eligible fictional incident. Draw unsupported negative commentary with probability 0.2 independently. These values create variation for testing. Never generate autism as a penalty or infer it from behavior.
4. Let skill S equal 25 times the weighted mean of dimensions before contextual changes. Live interview score = clip(0.8S + 13 + 5 × fluency − b × sensitivity + question effect + interviewer effect + occasion error, 0, 100). Draw the last three terms from centered normals with SD 5, 4 and 3 points. Default b = 5. Positive sensitivity represents a disadvantage under observation, negative a benefit. Assign shared question and interviewer IDs so repeated observations can estimate both.
5. Compare live, private plus debrief (same formula with b = 0), structured interview (same b as live, interviewer SD = 2), random and highest-W benchmark. These definitions isolate mechanisms. Allow equal noise and reversed advantages. Select highest K before examining outcomes. Simulated offers are accepted in v1. Later distinguish rejection, offer decline and withdrawal.
6. Raw appraisal A = clip(W + v × visibility + d × documentation + c × proactive disclosure + h × unsupported criticism + rater offset + review noise, 0, 100). Default v, d, c and h are zero. Draw rater offsets and noise independently with SD 4 each. Store every term. Compare c in {−6, 0, 6}, h in {−8, 0, 8}, v and d in {0, 4}. Include a zero-noise control. Keep scores before clipping to diagnose ceiling effects.
7. Apply absolute thresholds or force 20% high, 70% middle, 10% low within preassigned peer groups of 20 hires. Sort by A and seeded tie order. For other group sizes use largest remainder allocation with a documented tie priority. Warn where small groups produce empty categories. Keep raw and final labels.
8. For workplace experiments vary context independently of review weights. Example stress test with binary audited safeguards P, redundant approval burden B, documented help H and obstruction O. Add 0.25P − 0.25O to reliability, −0.25B to correctness under a fixed deadline, and 0.25H to handoff. Draw binary exposures independently at 0.5 in the demo, or explicitly set them by scenario. These are hypothetical pathways. Repeat with effects removed or reversed. Team interventions require joint team simulation before claiming net benefits.

For 100 fixed candidates spanning the score distribution, replay 1,000 interviews against the same competitor scores. Compare one-factor redraws to all-factor redraws. Then rerun all applicants jointly to include competition effects. Estimate selection probability and pairwise decision disagreement. Do not add one-factor variances as if interactions were zero. Report the probability of repeated rejection empirically across simulated sequences, allowing shared rater or question effects. Label fixed versus changing pools.

### Sensitivity and falsification

Vary seats from 1% to 30%, skill–fluency correlation from −0.5 to 0.5, noise from zero to double baseline, and appraisal weights in both directions. For correlated fluency use ρG + sqrt(1 − ρ²) × independent noise. Report the correlation with G separately from observed correlation with S. Sweep the rating cutoff and peer pool. Publish all predefined configurations, including ones where the conventional interview wins. Use 200 seeds for offline comparisons and double until the Monte Carlo SE of the primary paired rate difference is below 0.25 percentage points or 3,200 seeds. Flag unresolved noise.

Run a second model stress test in a later release. Train identical regularized logistic regressions to predict historical selection, ratings among hires and simulated work success. Compare on the same untouched future synthetic cohort against W qualification. Separate time periods and candidate IDs. Exclude post-hire features from predictors. Report calibration, precision at K, work regret and population coverage. An alternative model trained on a randomized assessment subsample predicts that assessment only. No imputation or weighting can recover job outcomes in regions with zero observation probability without extra assumptions [1].

## 6. Engineering and data contracts

### Deployment

Serve a static TypeScript application at SPARKTACUS. Use a Web Worker for single-seed runs, typed arrays for cohort data and accessible HTML tables for every plot. Use Python, NumPy and DuckDB for reference tests and offline sweeps. Generate shared fixture draws once for cross-language parity. Publish small aggregate JSON files for expensive sweeps and Parquet for offline exploration. No live cloud query, user accounts or server-side simulation in the public release.

Build order is scenario schema → reference simulator → golden fixtures → browser worker → visualizations → methods and exports. Continuous integration validates the schema, runs tests and checks generated outputs against the checked-in fixtures. A later opt-in study can use a separate restricted ingestion service and private storage. BigQuery and dbt are optional for approved partner extracts. No public client credentials or participant data in the static build.

| Record and grain | Required fields beyond common run ID | Key invariant |
|---|---|---|
| scenario, one run | scenario hash, engine version, seed, policy, N, K, parameters, study mode, evidence version | Reject K outside 1…N, invalid probabilities and unknown settings |
| candidate, one simulated person | person ID, factor draws, dimensions, exposure indicators | Stable across paired policies |
| assessment, one attempt | person, format, question, interviewer, repeat, score terms, total, decision | Exactly K selected per cohort |
| work, person × context × task | rubric version, opportunity, dimension scores, W, pass flag, provenance | Hidden for rejected people in employer view |
| review, person × rater × cycle | evidence version, rater role, raw score, peer pool, final category | Keep pre-calibration scores |
| outcome, person or team × window × measure | value, unit, source, eligibility, observed flag, missing reason | Preserve unknown, declined, censored and inapplicable |
| summary, scenario × policy × criterion × view | counts, denominators, coverage, uncertainty, metric definitions | No latent values in observed exports |

Expose three pure operations. simulate(config) returns synthetic records. summarize(records, criterion, view) masks unavailable outcomes before computing rates. compare(runA, runB) validates shared IDs and allowed changes before calculating differences. The browser mask teaches information limits and provides no privacy protection. Only synthetic data may enter that browser bundle.

Each export contains scenario.json, metrics.csv, README and a provenance manifest. Include a visible “Synthetic scenario” watermark on share cards and downloads. Share URLs contain only versioned, validated parameters and seed. Reject unbounded repeats, malformed input and unknown versions. Target initial 10,000-person run under two seconds on a documented reference laptop. Fall back to precomputed summaries on slow devices. Support keyboard navigation, screen readers, text alternatives and reduced motion.

## 7. Source acquisition plan

Start with synthetic fixtures and the research register below. The following datasets answer different questions. None supplies the missing outcomes of rejected engineers. Never join unrelated survey respondents by demographics or treat national marginals as their joint distribution.

| Source and access route | Proposed extraction and use | Constraints and validation |
|---|---|---|
| [O*NET Work Context, release 30.3](https://www.onetcenter.org/dictionary/30.3/csv/work_context.html) | Download occupation-level context rows, scale definitions and occupation codes. Check competition, autonomy, teamwork and time pressure for database architects and software developers. Select tasks from related occupational profiles | Validate scale direction, sample size and suppression flags. Occupational averages cannot identify team politics or individual ability. Verify release license and attribution |
| [OPM Federal Employee Viewpoint Survey](https://www.opm.gov/fevs/public-data-file/) | Start with a public release and its questionnaire. Inventory items about raising concerns, recognition, supervisory trust and performance differentiation. Use weighted response distributions where supported | Check item wording, survey weights, suppression and agency coverage by year. Federal perceptions cannot calibrate private-sector retaliation probabilities |
| [Workplace Employment Relations Study 2011](https://www.gov.uk/government/publications/the-2011-workplace-employment-relations-study-wers) | Inspect UK study documentation and obtain permitted files through the UK Data Service. Check compatible workplace IDs, appraisal practices, employee voice and workplace climate across management and employee instruments | Historical British workplaces. Account for workplace clustering, respondent type and weights. Confirm access terms and linkage before promising a comparison |
| [BLS NLSY97](https://www.bls.gov/nls/nlsy97.htm) | Use public-use employment histories through NLS Investigator. Construct employer spells, gaps, tenure and available separation reasons. Compare distributions by age and period | Resolve concurrent jobs, right censoring and changing identifiers. Cohort patterns cannot establish work ethic or causes of a particular move |
| Original volunteer assessments | Capture paired task results, randomized formats, blinded reviewer scores and optional self-reported barriers | Volunteers differ from applicants. No link to a live hiring decision. Assessments estimate task effects |
| Consenting employer partner | Request stage-specific scores, assignment rules, interviewer IDs, eligible applicant denominators, work evidence, pre/post calibration ratings and exit reasons | Require approved data access. Assess missingness, withdrawals and role mix. Realized performance is available only for some hires |
| Opt-in rejected-applicant follow-up | At 3, 6 and 12 months ask about comparable roles, opportunity, subsequent offers, responsibilities, outcomes and search duration | Record who did not respond. Success elsewhere cannot prove success in the original role. No scraping or deanonymizing applicants |

For each external source create a manifest with publisher, stable link, retrieval date, release, license, checksum, population, unit, field mapping, scale direction, weighting, exclusions and permitted uses. Freeze raw files privately if allowed. Fail a build on schema drift. Publish metadata and allowed aggregates only. A missing field stays unavailable. Track every parameter as illustrative, directly measured, derived or sensitivity-only. Record the justification and reviewer for any transition to measured status.

## 8. From demonstration to original evidence

### Study A · The interview lottery

Recruit consenting working engineers and job seekers, including autistic participants through accessible outreach. Pay equally for participation. Randomize equivalent tasks and order in a counterbalanced crossover. Each person completes a live narrated task and a private task with debrief, with matched time, tools, prompts and scoring. Use different tasks to reduce learning. Separate narration and observation in a later 2 × 2 study. The first experiment estimates their combined effect [9, 10].

Primary endpoint is the paired difference in blinded work score. Fit a mixed model with format, order, task and experience plus person and reviewer effects. Report first-period-only sensitivity for carryover. Record voluntary anxiety and accessibility needs separately. Estimate a preregistered format-by-self-identification interaction only with adequate precision. Offer “prefer not to answer”. Never interpret a group comparison as diagnosis of a particular rejection.

### Study B · Would you penalize the person who told you?

Start here for the first original study. Randomly assign managers to one of four versions of the ledger incident. Cross proactive versus prompted disclosure with individual tournament versus shared team rewards. All versions state the same fault, time of detection, correction, stakeholder impact and eventual disclosure. The only timing distinction is whether a routine prompt immediately preceded acknowledgment. Keep the wording and certainty of the technical conclusion identical. Collect one primary rating per evaluator before asking about promotion, trust or perceived competence.

| Condition | Sentence varied in the otherwise identical packet |
|---|---|
| Proactive | At the incident review, Alex opened by saying, “I made the retry assumption that caused the duplicate entries.” |
| Prompted | At the incident review, the chair asked who made the retry assumption. Alex replied, “I made the retry assumption that caused the duplicate entries.” |

Pretest comprehension and realism. Randomize within management-experience strata. Estimate rating = intercept + proactive + tournament + proactive × tournament + strata, using robust standard errors. Publish cell means, contrasts and 95% intervals. A vignette captures judgments, not actual promotions. Follow separately with an unsupported-criticism and correction experiment, a confidence-wording experiment, and a forced-ranking exercise with identical work placed in different peer pools. Avoid changing several features in the same sentence.

### Study C · Hiring policy and follow-up

With an employer partner, sample a known fraction of consenting applicants on both sides of an interview cutoff for a paid, independent work sample. Keep results separate from the hiring decision. Estimate screen disagreement against that common task using inverse sampling weights where probabilities are known and positive. Report nonresponse sensitivity. This supplies evidence on missed task performance, leaving actual employment outcomes unresolved. Compare real hiring policies prospectively at equal capacity only where assignment, opportunities and outcomes can be responsibly evaluated.

For all studies preregister the smallest effect worth detecting, primary contrast, exclusions and stopping rule. Pilot for variance and reliability, then simulate sample size for 80% power at two-sided 5% significance with planned clustering and attrition. For orientation only, a balanced independent four-cell study with SD 15 and a six-point interaction needs approximately 196 evaluators per cell using a normal approximation, before attrition. A small LinkedIn poll is exploratory. Report uncertainty, missingness, reviewer agreement before adjudication and all prespecified null results. Adjust secondary comparisons within each family.

### Governance before recruitment

Obtain applicable ethics and privacy review, accessible consent and a retention plan. Collect no names of employers or coworkers, diagnoses by inference, résumés or confidential work samples. Make disability disclosure optional and segregate it from scoring. Keep contact details separate from pseudonymous responses with restricted access. Delete contact links within 30 days of final follow-up and raw responses after 12 months from study close unless a reviewed protocol specifies otherwise. Support withdrawal until irreversible aggregation. Suppress cells below 10 and complementary cells that would expose them. Review combinations for reidentification. Publish only approved aggregates. These are proposed project safeguards.

## 9. Evidence register

The studies motivate mechanisms and controls. None supplies universal weights for engineering teams. Source numbers refer to design decisions above.

| ID | Primary research or synthesis | Finding, boundary and implementation decision |
|---|---|---|
| 1 | [Lakkaraju et al., 2017, The Selective Labels Problem, KDD](https://www.kdd.org/kdd2017/papers/view/the-selective-labels-problem-evaluating-algorithmic-predictions-in-the-pres) | Prior decisions determine which outcomes become observable. Show an employer view, bounds and a separate simulation reveal. Identification techniques depend on assumptions about decision makers |
| 2 | [Scullen, Mount & Goff, 2000, Understanding the Latent Structure of Job Performance Ratings](https://pubmed.ncbi.nlm.nih.gov/11125659/) | In two managerial developmental-rating datasets, rater-specific effects accounted for 62% and 53% of variance. Those percentages are neither error rates nor transferable to engineering reviews. Store multiple raters and estimate rater effects |
| 3 | [Forsgren et al., 2021, The SPACE of Developer Productivity](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/) | Multidimensional framework for developer productivity. Separate team, task and well-being measures. This framework does not validate the proposed rubric weights |
| 4 | [Blom and colleagues, Pathology or Inconvenience? A Meta-Analysis of the Impact of Red Tape on People and Organizations](https://doi.org/10.1177/0734371X20924117) | Synthesis finds constraining and alienating effects with little overall performance effect. Model burden and performance separately. Test neutral and beneficial process effects too |
| 5 | [Duffy, Ganster & Pagon, 2002, Social Undermining in the Workplace](https://doi.org/10.5465/3069350) | Field research on undermining and support among Slovenian police officers motivates measuring both. It does not identify the effect of a false rumor on an engineer’s promotion |
| 6 | [Berger, Harbring & Sliwka, 2013, Performance Appraisals and the Impact of Forced Distribution](https://doi.org/10.1287/mnsc.1120.1624) | The experimental effect of forced distribution depended on whether workers could sabotage each other. Vary ranking and obstruction separately. Laboratory productivity effects do not establish corporate prevalence |
| 7 | [Burris, 2012, The Risks and Rewards of Speaking Up](https://doi.org/10.5465/amj.2010.0562) | Manager reactions differed for challenging and supportive voice. Test context and framing. This does not show that every admission of error is punished |
| 8 | [Exley & Kessler, 2022, The Gender Gap in Self-Promotion](https://academic.oup.com/qje/article/137/3/1345/6513425) | Equally performing participants described their performance differently in the studied settings. Hold work constant when varying self-description. Avoid inferring dishonesty or generalizing to disability |
| 9 | [Behroozi et al., 2020, Does Stress Impact Technical Interview Performance?](https://doi.org/10.1145/3368089.3409712) | A randomized whiteboard study involving 48 computer science students found lower performance in the observed setting. Test format directly with experienced engineers. No autism-specific effect follows |
| 10 | [Maras et al., 2021, Ameliorating the Disadvantage for Autistic Job Seekers](https://pubmed.ncbi.nlm.nih.gov/33339462/) | In a 50-person mock-interview study, ratings improved with adapted questions, particularly for autistic participants. Fixed order limits causal attribution. Counterbalance tasks and test explicit prompts |
| 11 | [Sackett et al., 2022, Revisiting Meta-Analytic Estimates of Validity in Personnel Selection](https://pubmed.ncbi.nlm.nih.gov/34968080/) | Revised estimates support structured interviews as a strong comparator. Include a credible structured baseline. Avoid applying a universal correction for range restriction |
| 12 | [Cohn et al., 2021, Frequent Job Changes Can Signal Poor Work Attitude and Reduce Employability](https://doi.org/10.1093/jeea/jvaa017) | A résumé experiment found fewer callbacks for more employers. Test whether employment history changes selection and separately whether it predicts a specified outcome. Callback differences alone cannot establish individual reliability |
| 13 | [Hoffman, Kahn & Li, Discretion in Hiring](https://www.nber.org/papers/w21709) | Evidence from service-sector hiring supports taking test-based predictions of tenure seriously. Include test-led and discretionary policies. Tenure is a distinct outcome from engineering contribution |

## 10. Delivery plan and acceptance tests

| Milestone | Build | Completion gate |
|---|---|---|
| 1 · Research baseline | Rubric, source manifest, schema, reference engine and fixed examples | Identical config reproduces outputs. Counts and bounds match §4. No demographic variables determine competence |
| 2 · Public release | Two reveals, replay, fixed-capacity benchmark, sources, accessible figures, export and article link | Blind view cannot export missing scores. Review-only changes preserve work hashes and hiring IDs. Policy changes preserve candidate draws. Shared scenario round-trips |
| 3 · Validation | Sensitivity sweeps, alternative outcome definitions, methods critique | Publish neutral, reversed and unfavorable scenarios. Verify zero-noise identical scoring gives identical decisions and best-W selection has zero work regret |
| 4 · Original evidence | Pilot disclosure vignettes, then paired interview study and follow-up | Reviewed protocol, consent, preregistration, power analysis, secure storage and publication plan complete before enrollment |
| 5 · Optional extension | Historical-decision model versus work-outcome model | Identical evaluation cohort, no target leakage, explicit training population and transparent limits |

Additional automated tests must cover all-pass and all-fail cohorts, tied scores, tiny peer groups, unscorable tasks, late reviews, duplicate person IDs, unsupported schema versions and missing eligibility. Forced categories must sum to the group size. Changing the peer group may change rank but cannot change raw appraisal. The disclosure example in §3 must reproduce both winners. Validate CSV and JSON totals against the rendered table.

**Publication rule.** Every result names the population, criterion, time window, comparison and evidence type. Each public chart says whether values are simulated, observed or estimated. The original personal story motivates the question. It cannot identify the reason for an individual rejection.

**First release question for readers**

> If your hiring model predicted exactly who would receive the best annual reviews, what evidence would convince you that it had also found the people who would do the best work?
