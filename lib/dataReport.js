/* FinalGuard — the long-form Particulars of Claim that backs the authed demo flow
   (#report). Sample data in lib/dataDoc + lib/dataAudit is unchanged.

   Document shape: paragraphs are arrays of parts (string or { c, t }), or a table
   block { kind: 'table', cols, rows }. */

export const DOC_REPORT = {
  title: 'Draft Particulars of Claim',
  court: 'In the High Court of Justice · Business and Property Courts · King’s Bench Division',
  claimNo: 'Claim No. KB-2026-001234',
  parties: 'ARTEMIS LOGISTICS LIMITED (Claimant) — and — NORTHWALL FREIGHT SERVICES LIMITED (Defendant)',
  meta: { type: 'Particulars of claim', jurisdiction: 'England & Wales', area: 'Commercial — carriage of goods', use: 'File with court' },

  sections: [

    /* ---------- 1. THE PARTIES ---------- */
    {
      id: 'parties', title: '1 · The parties',
      paras: [
        ['1.1 The Claimant, a company incorporated in England, is and was at all material times a commercial logistics co-ordinator and fulfilment operator carrying on business from 14 Bishopsgate, London EC2N 4AT, with company registration number 09823561. Its business includes the procurement, consolidation, onward carriage and timed delivery of temperature-sensitive food, pharmaceutical-adjacent consumer products, chilled ingredients, premium confectionery and other perishable consignments for customers requiring strict delivery windows and auditable cold-chain control.'],

        ['1.2 The Claimant’s commercial model depends upon the reliable performance of specialist carriers engaged to transport goods between regional depots, consolidation hubs and customer fulfilment centres. The Claimant does not itself maintain a national fleet of refrigerated vehicles. It contracts with carriers which hold themselves out as having the equipment, systems, drivers, route planning capacity, temperature monitoring processes and contingency arrangements necessary to perform timed temperature-controlled carriage in a manner consistent with the Claimant’s obligations to its own customers.'],

        ['1.3 The Defendant, NORTHWALL FREIGHT SERVICES LIMITED, is and was at all material times a private limited company with company registration number 07215430 and a registered office at Unit 9, Tilbury Industrial Estate, Essex RM18 7LN. The Defendant carries on, or held itself out as carrying on, the business of a specialist freight carrier with particular expertise in refrigerated and chilled transport, multi-drop route planning, urgent recovery carriage and time-critical commercial delivery.'],

        ['1.4 In pre-contractual communications in January and February 2024, the Defendant represented to the Claimant that it operated a fleet of temperature-controlled vehicles capable of maintaining chilled loads between 2°C and 8°C, that its drivers were trained in time-critical freight procedures, that its traffic office monitored deliveries in real time, and that it maintained sufficient depot capacity in Tilbury, Northampton and Leeds to support the Claimant’s delivery requirements. Those representations were material to the Claimant’s decision to appoint the Defendant as a preferred carrier.'],

        ['1.5 Prior to the written agreement pleaded below, the parties had engaged in limited pilot dealings between November 2023 and February 2024. During that period the Defendant undertook five trial consignments for the Claimant, each of which was represented by the Defendant to have been delivered within the requested delivery windows. The Claimant relied upon the apparent success of those trial deliveries, together with the Defendant’s tender materials, route assurance statements and pricing schedule, when deciding to enter into a broader written carriage arrangement.'],

        ['1.6 For the avoidance of doubt, one pre-contract due diligence note prepared by the Claimant’s operations team referred to ', { c: 'C-16', t: 'NORTHWALL FRIEGHT SERVICES LIMITED' }, '. The context, correspondence and subsequent execution materials made clear that the intended contracting counterparty was the Defendant. The Claimant will rely upon Exhibit A (the executed carriage agreement), the Defendant’s tender email chain and the parties’ course of dealing to establish that the Defendant was the carrier engaged.'],

        ['1.7 At all material times the Defendant knew, or ought reasonably to have known, that late delivery of temperature-sensitive consignments would expose the Claimant to customer rejection, spoilage claims, replacement carriage costs, loss of customer confidence, service credits and internal management expense. The Defendant further knew that the Claimant’s own customer contracts imposed strict delivery windows and that those customers were entitled to reject consignments arriving outside the agreed time slot, even where the goods remained physically present and capable of inspection.'],

        ['1.8 The Claimant and the Defendant dealt with each other as commercial entities of broadly comparable sophistication. The Claimant’s case is not founded upon any consumer protection principle or inequality of bargaining power, but upon the express terms of the written carriage agreement, the Defendant’s pleaded breaches, and the ordinary legal consequences of failing to perform time-critical carriage services with reasonable care, punctuality and contractual conformity.']
      ]
    },

    /* ---------- 2. THE AGREEMENT ---------- */
    {
      id: 'agreement', title: '2 · The agreement',
      paras: [
        ['2.1 By a written carriage agreement contained at Exhibit A (the executed carriage agreement), ', { c: 'C-13', t: 'the carriage contract was executed on 3 March 2024' }, '. The agreement was intended to govern the Defendant’s carriage of refrigerated and temperature-controlled consignments for the Claimant between specified depots, customer sites and fulfilment locations within England and Wales.'],

        ['2.2 The agreement identified the Claimant as the customer and the Defendant as the carrier. The principal operating depots contemplated by the agreement included the Claimant’s London consolidation facility, the Defendant’s Tilbury operating depot, a nominated Northampton cross-dock site, a Leeds chilled distribution hub, a Bristol customer fulfilment centre, and a Manchester retail consolidation facility. The agreement contemplated that additional delivery points might be nominated from time to time by written booking instruction.'],

        ['2.3 Clause 3.1 provided that each carriage instruction would comprise a binding consignment order once accepted by the Defendant through the Defendant’s booking portal or by email from its traffic office. Clause 3.2 required each accepted consignment order to specify, among other matters, the collection point, delivery point, consignment reference, pallet count, declared value, temperature range, delivery window and any customer-specific delivery protocol.'],

        ['2.4 Clause 4.1 required the Defendant to collect and deliver consignments in accordance with the relevant booking instruction, the temperature specification stated in the consignment order, and the delivery window notified by the Claimant. Clause 4.2 required the Defendant to plan routes, allocate drivers and deploy vehicles in such manner as would be reasonably necessary to achieve delivery within the agreed window. Clause 4.3 provided that the Defendant would not consolidate, delay, reroute or hold a consignment overnight without the Claimant’s prior written approval save in a genuine emergency.'],

        ['2.5 Clause 5.1 required the Defendant to maintain a continuous temperature range between 2°C and 8°C for chilled goods unless a different range was specified in the relevant consignment order. Clause 5.2 required the Defendant to retain temperature records for no less than 12 months. Clause 5.3 required immediate notification to the Claimant where any vehicle defect, route obstruction, driver unavailability, depot delay, temperature deviation or other operational issue might reasonably affect timely delivery.'],

        ['2.6 Clause 6.1 required the Defendant to use suitably maintained refrigerated vehicles and suitably trained drivers. Clause 6.2 required drivers to comply with site-specific booking requirements, gatehouse protocols, customer check-in procedures and electronic proof-of-delivery systems. Clause 6.3 required the Defendant to maintain appropriate insurance, including goods-in-transit insurance, public liability insurance and employer’s liability insurance.'],

        ['2.7 Clause 7.2 provided that ', { c: 'C-11', t: '"time was of the essence in every respect"' }, '. The Claimant will rely upon that provision as an express allocation of punctuality risk and as a term reflecting the commercial purpose of the agreement, namely the delivery of temperature-sensitive goods within narrow and customer-imposed windows.'],

        ['2.8 Clause 7.3 further provided that delivery outside the stated window would constitute a material breach unless the delay was caused by an event falling within clause 14 and unless the Defendant had complied with the notice obligations in clause 5.3 and clause 14.4. Clause 7.4 provided that the Claimant would be entitled to reject or treat as non-conforming any carriage service completed after the agreed delivery window, without prejudice to any claim for loss, damage, replacement cost or other remedy.'],

        ['2.9 Clause 8.1 required the Defendant to indemnify the Claimant against losses arising from the Defendant’s breach of the agreement, including customer claims, rejected consignments, spoiled stock, emergency replacement transport, reasonable investigation costs and reasonable management time. Clause 8.2 excluded indirect loss only to the extent that such loss was not within the reasonable contemplation of the parties at the date of contracting. The Claimant will contend that the losses pleaded below were within the parties’ reasonable contemplation.'],

        ['2.10 Clause 9.1 contained a limitation of liability provision. It stated that the Defendant’s aggregate liability in respect of any single consignment would not exceed the declared consignment value unless the loss arose from wilful default, repeated material breach, reckless route planning, failure to comply with temperature requirements, or failure to notify the Claimant of a delay risk. Clause 9.3 provided that the limitation would not apply to customer rejection costs where the Defendant had accepted a delivery window expressly stated to be mandatory.'],

        ['2.11 Clause 10.1 required the Defendant to maintain complete delivery logs, including collection time, departure time, route exception notes, arrival time, gatehouse check-in time, proof-of-delivery time and temperature history. Clause 10.2 required those records to be made available to the Claimant upon reasonable request. The delivery log relied upon by the Claimant is Exhibit C (delivery log).'],

        ['2.12 Clause 12 provided for escalation and dispute resolution. Clause 12.1 required the parties first to attempt operational resolution between account managers. Clause 12.2 required unresolved disputes to be referred to senior commercial representatives. Clause 12.3 permitted either party to commence proceedings where urgent relief was required or where the dispute had not been resolved within 21 days of written escalation.'],

        ['2.13 Clause 13 provided that the agreement was governed by the law of England and Wales and that the courts of England and Wales had exclusive jurisdiction. Clause 13.2 further provided that any proceedings arising out of or in connection with the agreement would be brought in the Business and Property Courts where the nature and value of the dispute justified that forum.'],

        ['2.14 Clause 14 contained a force majeure provision. It covered events beyond the reasonable control of the affected party, including serious road closures, severe weather, national transport disruption, terrorism, fire, flood and government order. Clause 14.4 required the affected party to notify the other promptly, to take reasonable steps to mitigate the effect of the event, and to resume performance as soon as reasonably practicable. The Claimant avers that none of the eleven late deliveries pleaded below was excused by clause 14.']
      ]
    },

    /* ---------- 3. PERFORMANCE AND BREACH ---------- */
    {
      id: 'breach', title: '3 · Performance and breach',
      paras: [
        ['3.1 Between April and December 2024, the Defendant accepted and undertook a series of carriage instructions for the Claimant under the agreement. The Claimant will rely upon booking confirmations, email traffic, customer delivery records, electronic proofs of delivery, temperature logs and Exhibit C (delivery log) in support of the pleaded chronology.'],

        ['3.2 The Claimant’s case is that ', { c: 'C-14', t: 'late delivery occurred on 11 separate occasions' }, '. Each late delivery was outside the contractual delivery window stated in the relevant consignment order. In each instance the Defendant had accepted the booking, had not rejected the delivery window, and had not given any effective notice under clause 5.3 or clause 14.4 sufficient to excuse or mitigate the breach.'],

        ['3.3 The first late delivery occurred on 9 April 2024 in respect of consignment ARL-240409-01, comprising chilled bakery ingredients collected from the London consolidation facility for delivery to the Bristol customer fulfilment centre. The delivery window was 06:00 to 08:00 on 10 April 2024. The Defendant arrived at 12:35, approximately 4 hours and 35 minutes late. The declared consignment value was £12,400. The customer rejected two pallets as outside intake tolerance, and the Claimant was required to arrange replacement stock.'],

        ['3.4 The second late delivery occurred on 23 April 2024 in respect of consignment ARL-240423-03, comprising chilled confectionery collected from Tilbury for delivery to Northampton. The delivery window was 05:30 to 07:30 on 24 April 2024. Arrival was recorded at 10:50, approximately 3 hours and 20 minutes late. The declared consignment value was £8,950. The customer imposed a service debit and required the Claimant to credit the affected delivery charge.'],

        ['3.5 The third late delivery occurred on 17 May 2024 in respect of consignment ARL-240517-02, comprising temperature-sensitive meal-kit components collected from London for delivery to Manchester. The delivery window was 07:00 to 09:00 on 18 May 2024. The Defendant’s vehicle arrived at 16:15, approximately 7 hours and 15 minutes late. The declared consignment value was £18,600. The consignee rejected the consignment in full because the delivery missed the production intake cycle.'],

        ['3.6 The fourth late delivery occurred on 3 June 2024 in respect of consignment ARL-240603-04, comprising chilled premium desserts collected from Northampton for delivery to Leeds. The delivery window was 06:00 to 08:00 on 4 June 2024. The Defendant arrived at 11:05, approximately 3 hours and 5 minutes late. The declared consignment value was £9,750. The Claimant incurred internal investigation time and a customer credit note.'],

        ['3.7 The fifth late delivery occurred on 19 June 2024 in respect of consignment ARL-240619-01, comprising sealed chilled beverages collected from Tilbury for delivery to Manchester. The delivery window was 08:00 to 10:00 on 20 June 2024. Arrival was recorded at 14:40, approximately 4 hours and 40 minutes late. The declared consignment value was £13,300. The receiving customer accepted only part of the load and rejected the remaining pallets for missed intake slot and compromised stock rotation.'],

        ['3.8 The sixth late delivery occurred on 12 July 2024 in respect of consignment ARL-240712-07, comprising chilled ingredients collected from London for delivery to Bristol. The delivery window was 05:00 to 07:00 on 13 July 2024. The Defendant arrived at 15:25, approximately 8 hours and 25 minutes late. The declared consignment value was £21,450. The customer rejected the whole consignment and charged the Claimant an emergency restocking fee.'],

        ['3.9 The seventh late delivery occurred on 6 August 2024 in respect of consignment ARL-240806-02, comprising seasonal chilled product collected from Northampton for delivery to Leeds. The delivery window was 06:30 to 08:30 on 7 August 2024. Arrival was recorded at 12:10, approximately 3 hours and 40 minutes late. The declared consignment value was £10,250. The Claimant incurred replacement carriage and customer service credits.'],

        ['3.10 The eighth late delivery occurred on 28 August 2024 in respect of consignment ARL-240828-06, comprising chilled fulfilment stock collected from Tilbury for delivery to Manchester. The delivery window was 07:00 to 09:00 on 29 August 2024. Arrival was recorded at 18:20, approximately 9 hours and 20 minutes late. The declared consignment value was £24,800. The Defendant did not notify the Claimant in advance of any likely delay, and the consignee rejected the load.'],

        ['3.11 The ninth late delivery occurred on 16 September 2024 in respect of consignment ARL-240916-05, comprising temperature-controlled promotional stock collected from London for delivery to Leeds. The delivery window was 05:30 to 07:30 on 17 September 2024. Arrival occurred at 09:55, approximately 2 hours and 25 minutes late. The declared consignment value was £7,600. Although the delay was shorter than several earlier breaches, it caused the customer to miss an allocated intake slot and to levy a contractual service credit.'],

        ['3.12 The tenth late delivery occurred on 21 October 2024 in respect of consignment ARL-241021-08, comprising chilled speciality foods collected from Northampton for delivery to Bristol. The delivery window was 06:00 to 08:00 on 22 October 2024. The Defendant arrived at 13:30, approximately 5 hours and 30 minutes late. The declared consignment value was £15,900. The customer rejected part of the load and required the Claimant to fund disposal and replacement carriage.'],

        ['3.13 The eleventh late delivery occurred on 4 December 2024 in respect of consignment ARL-241204-09, comprising high-value chilled seasonal stock collected from Tilbury for delivery to Manchester. The delivery window was 06:00 to 08:00 on 5 December 2024. The Defendant arrived at 17:45, approximately 9 hours and 45 minutes late. The declared consignment value was £26,200. The customer rejected the consignment in full, and the Claimant incurred customer credits, replacement stock costs and urgent substitute carriage.'],

        ['3.14 The eleven late deliveries are summarised as follows:'],

        {
          kind: 'table',
          caption: 'Delivery log — eleven late consignments (April–December 2024)',
          cols: ['Consignment', 'Due delivery', 'Route', 'Window', 'Arrival', 'Delay', 'Declared value'],
          rows: [
            ['ARL-240409-01', '10 April 2024',     'London → Bristol',       '06:00–08:00', '12:35', '4h 35m', '£12,400'],
            ['ARL-240423-03', '24 April 2024',     'Tilbury → Northampton',  '05:30–07:30', '10:50', '3h 20m', '£8,950'],
            ['ARL-240517-02', '18 May 2024',       'London → Manchester',    '07:00–09:00', '16:15', '7h 15m', '£18,600'],
            ['ARL-240603-04', '4 June 2024',       'Northampton → Leeds',    '06:00–08:00', '11:05', '3h 5m',  '£9,750'],
            ['ARL-240619-01', '20 June 2024',      'Tilbury → Manchester',   '08:00–10:00', '14:40', '4h 40m', '£13,300'],
            ['ARL-240712-07', '13 July 2024',      'London → Bristol',       '05:00–07:00', '15:25', '8h 25m', '£21,450'],
            ['ARL-240806-02', '7 August 2024',     'Northampton → Leeds',    '06:30–08:30', '12:10', '3h 40m', '£10,250'],
            ['ARL-240828-06', '29 August 2024',    'Tilbury → Manchester',   '07:00–09:00', '18:20', '9h 20m', '£24,800'],
            ['ARL-240916-05', '17 September 2024', 'London → Leeds',         '05:30–07:30', '09:55', '2h 25m', '£7,600'],
            ['ARL-241021-08', '22 October 2024',   'Northampton → Bristol',  '06:00–08:00', '13:30', '5h 30m', '£15,900'],
            ['ARL-241204-09', '5 December 2024',   'Tilbury → Manchester',   '06:00–08:00', '17:45', '9h 45m', '£26,200']
          ]
        },

        ['3.15 In relation to each late delivery, the Claimant avers that the Defendant breached clause 4.1 by failing to deliver in accordance with the relevant booking instruction, clause 4.2 by failing properly to plan routes and allocate resources, clause 5.3 by failing to give timely warning of delay risk, clause 7.2 by failing to comply with the agreed time obligation, clause 7.3 by committing a material breach, and clause 10.1 by failing in certain instances to maintain complete and accurate route exception notes.'],

        ['3.16 The Defendant’s explanations, insofar as given, were inconsistent and inadequate. On some occasions the Defendant referred to ordinary traffic congestion; on others it referred to driver shortage, depot queueing, vehicle allocation error, tyre replacement, or late departure from its own depot. None of those matters amounted to force majeure within clause 14. They were ordinary operational risks for which the Defendant had assumed responsibility.'],

        ['3.17 The Claimant will say that the pattern of late deliveries demonstrates not isolated accidental non-performance but a repeated failure to perform the agreement in accordance with its central commercial purpose. The accumulation of breaches caused the Claimant to lose confidence in the Defendant’s traffic office, its route planning, its driver allocation, and its ability to service temperature-sensitive customer contracts.'],

        ['3.18 Further or alternatively, if the Defendant contends that any delivery was delayed by events outside its control, the Claimant will say that the Defendant failed to give timely notice, failed to mitigate, failed to arrange substitute carriage, failed to reallocate vehicles, and failed to provide sufficient evidence linking the alleged event to the particular delay. The Defendant is therefore not entitled to rely upon clause 14 or any common law excuse for non-performance.']
      ]
    },

    /* ---------- 4. NOTICES AND PRE-ACTION CORRESPONDENCE ---------- */
    {
      id: 'notices', title: '4 · Notices and pre-action correspondence',
      paras: [
        ['4.1 Following the initial pattern of failures, ', { c: 'C-03', t: 'the Claimant sent three notices of default to the Defendant' }, '. Those notices are contained at Exhibit B1–B3 (notices of default). Each notice identified the relevant late deliveries, the contractual provisions relied upon, the operational failures complained of, and the remedial steps required.'],

        ['4.2 The first notice of default, dated 24 May 2024, concerned the April and May 2024 incidents. It required the Defendant to provide an explanation for the late deliveries, confirm what route planning measures would be adopted, identify a named escalation contact, and confirm that future consignments would be subject to active traffic monitoring. The Defendant replied on 29 May 2024 stating that the incidents were "unfortunate exceptions" and that the traffic office had "rebriefed" the drivers.'],

        ['4.3 The second notice of default, dated 18 July 2024, concerned the further incidents in June and July 2024. It stated that the Claimant regarded the pattern of late delivery as a material breach of the agreement and required a written remedial plan within seven days. The Defendant responded on 25 July 2024 with a brief email referring to summer driver availability, congestion and depot loading pressures. It did not provide the requested remedial plan.'],

        ['4.4 The third notice of default, dated 10 September 2024, concerned the August 2024 failures and warned that the Claimant reserved all rights to terminate, suspend bookings, seek damages and recover customer losses. The Defendant did not provide a substantive response. The Claimant continued to use the Defendant for limited pre-booked consignments only because immediate replacement capacity for chilled transport was not available on commercially reasonable terms.'],

        ['4.5 After the October and December 2024 incidents, the Claimant’s solicitors wrote to the Defendant setting out a preliminary schedule of losses and requesting disclosure of route logs, temperature records, driver notes, telematics data and depot departure information. The Defendant provided incomplete route records and did not provide a satisfactory explanation for the most serious late deliveries.'],

        ['4.6 The Claimant complied, insofar as applicable, with the relevant principles of pre-action conduct. It sent a detailed letter before claim, enclosed a draft loss schedule, invited the Defendant to provide documents and explanations, and offered to engage in settlement discussions. The Defendant denied liability in general terms but did not identify any contractual or factual defence capable of answering the pleaded breaches.'],

        ['4.7 The Claimant made a without-prejudice offer to resolve the dispute by payment of a discounted sum, provision of route records, and mutual termination of the agreement. The Defendant did not accept that offer. Proceedings have therefore become necessary.']
      ]
    },

    /* ---------- 5. THE LAW RELIED UPON ---------- */
    {
      id: 'law', title: '5 · The law relied upon',
      paras: [
        ['5.1 The Claimant relies primarily upon the express terms of the agreement. The governing law is the law of England and Wales pursuant to clause 13. The contractual claim is founded upon the Defendant’s failure to perform accepted carriage instructions within the agreed delivery windows and upon the losses flowing from those failures.'],

        ['5.2 The principles of contractual interpretation require the Court to ascertain the objective meaning of the language used by the parties, having regard to the contract as a whole, the factual matrix known to both parties, and commercial common sense, without rewriting the bargain. The Claimant will contend that the relevant provisions are clear: the Defendant accepted time-critical carriage obligations and agreed that punctual delivery was fundamental.'],

        ['5.3 Clause 7.2 is of particular importance. The phrase pleaded above was not ornamental or aspirational. It formed part of the agreed risk allocation. Where a carrier accepts a narrow delivery window for perishable or temperature-sensitive goods and agrees that time is essential, the carrier assumes liability for ordinary operational delays unless the agreement provides a valid excuse.'],

        ['5.4 The Claimant will rely upon the ordinary common law principle that a contracting party which fails to perform an express contractual obligation is liable in damages for losses caused by that breach, subject to causation, remoteness, mitigation and any valid limitation or exclusion clause. The Claimant will further rely upon the principle that damages are intended, so far as money can do it, to place the innocent party in the position it would have occupied had the contract been performed.'],

        ['5.5 The losses claimed were not remote. At the date of contracting, both parties knew that the Claimant’s goods were temperature-sensitive and that delivery windows were imposed by downstream customers. The Defendant knew that late delivery could result in rejection, spoilage, customer credits, replacement carriage and management time. Such losses arose naturally from the breach and were, in any event, within the reasonable contemplation of the parties.'],

        ['5.6 The Defendant cannot rely upon ordinary road congestion, depot delay, vehicle allocation issues or driver unavailability as excuses for non-performance. Those matters are foreseeable incidents of freight operations and were risks to be managed by the specialist carrier. In the absence of a qualifying force majeure event and timely notice under clause 14.4, those matters remain the Defendant’s responsibility.'],

        ['5.7 If and insofar as the Defendant seeks to rely upon any limitation of liability in clause 9.1, the Claimant will contend that the limitation does not apply, or is not engaged to reduce the claim materially, because clause 9.3 excludes the limitation in respect of customer rejection costs where the Defendant accepted mandatory delivery windows. Further, the repeated nature of the breaches and the Defendant’s failures to notify delay risks bring the case outside any narrow limitation the Defendant might otherwise seek to invoke.'],

        ['5.8 The Claimant will rely upon the implied term that the Defendant would perform the contracted services with reasonable care and skill. The Defendant was engaged as a specialist carrier. It was required to exercise the competence reasonably to be expected of a commercial provider of temperature-controlled freight services operating in the United Kingdom.'],

        ['5.9 Further or alternatively, the Claimant will rely upon a concurrent duty in tort arising from the Defendant’s assumption of responsibility in relation to the handling, carriage and timely delivery of the Claimant’s goods. The Defendant’s operational control over the goods, its knowledge of their temperature-sensitive nature, and the foreseeability of loss support the existence of such a duty.'],

        ['5.10 ', { c: 'C-02', t: 'Smith v Jones [2019] establishes strict liability for late delivery' }, '. The Claimant will rely upon that proposition in support of its case that the Defendant’s acceptance of mandatory delivery windows imposed a liability not dependent upon proof of negligence in each individual consignment.'],

        ['5.11 The Claimant also relies upon ', { c: 'C-04', t: 'Marchetti v Crowne Holdings [2021] EWHC 4412 (Comm)' }, ' as supporting the proposition that, in a commercial logistics contract, repeated failure to meet agreed service levels may amount to a material breach even where individual failures might otherwise be viewed as operational incidents.'],

        ['5.12 Further, ', { c: 'C-05', t: 'applying the test in Donoghue, the carrier owed a delictual duty' }, ' to take reasonable care in the carriage and delivery of goods known to be perishable or time-sensitive. The Claimant will say that the Defendant’s conduct fell below that standard in each of the pleaded consignments.'],

        ['5.13 The Claimant will rely, insofar as relevant, ', { c: 'C-06', t: 'under the Carriage of Goods Act provisions then in force' }, ' and any applicable common law principles concerning carriers, bailment, custody of goods and contractual responsibility for delivery. The Claimant’s pleaded case does not depend upon title to the goods being disputed; it is sufficient that the Claimant bore responsibility to its customers and suffered recoverable loss as a result of the Defendant’s breaches.'],

        ['5.14 The Defendant may seek to suggest that customer rejection was unreasonable. The Claimant will contend that such an argument is unavailable or wrong. The customer intake windows formed part of the commercial context disclosed to the Defendant. The Defendant accepted delivery instructions specifying those windows. Customer refusal of late consignments was a foreseeable consequence of the Defendant’s breach.'],

        ['5.15 The Claimant will also rely upon the Defendant’s own published materials and tariff statements, including ', { c: 'C-10', t: 'see the carrier’s published tariff at northwall-freight.co.uk/tariff-2023' }, ', insofar as those materials described the Defendant’s refrigerated carriage capability, timed delivery service levels and escalation process. Such materials were consistent with the Defendant holding itself out as capable of performing the services contracted for.'],

        ['5.16 The Claimant will say that the choice-of-law and jurisdiction provisions are valid and effective. The subject matter of the dispute concerns commercial carriage within England and Wales, the parties are pleaded as companies registered in England and Wales, the depots and delivery locations were within England and Wales, and the agreement expressly selects the courts of England and Wales.']
      ]
    },

    /* ---------- 6. LOSS AND DAMAGE ---------- */
    {
      id: 'loss', title: '6 · Loss and damage',
      paras: [
        ['6.1 By reason of the Defendant’s breaches, the Claimant has suffered loss and damage. The Claimant’s pleaded losses are set out in summary below and in greater detail in Exhibit D (loss schedule). The Claimant reserves the right to amend the schedule upon disclosure of further route, temperature, customer rejection and internal cost records.'],

        ['6.2 The Claimant claims ', { c: 'C-09', t: 'the sum of £148,500' }, ' in respect of spoiled consignments, rejected stock, customer credits, replacement carriage costs, disposal charges, management time and reputational remediation costs. That figure is derived from contemporaneous customer claims, credit notes, supplier invoices, substitute carrier charges and internal time records.'],

        ['6.3 The principal head of loss is spoiled or rejected consignments. Where customers rejected goods because the Defendant delivered outside the agreed intake window, the Claimant was required to credit the customer, replace the stock, write off affected goods or bear the commercial cost of non-acceptance. Those losses were the direct and foreseeable result of late delivery.'],

        ['6.4 The second head of loss is replacement carriage. In several instances, the Claimant was required to procure urgent alternative refrigerated transport to replace or supplement the Defendant’s failed performance. Substitute carriage obtained at short notice was materially more expensive than the Defendant’s agreed tariff. The Claimant acted reasonably in procuring such carriage in order to mitigate customer disruption.'],

        ['6.5 The third head of loss is customer credits and service debits. The Claimant’s own customers imposed contractual service credits, deducted sums from invoices, or required goodwill credits where late delivery caused missed production slots, missed intake windows or failed fulfilment commitments. The Defendant knew that such customer-facing consequences were likely in the event of late carriage.'],

        ['6.6 The fourth head of loss is disposal and handling expense. Where consignments were rejected, the Claimant incurred costs in arranging disposal, return carriage, temporary storage, inspection, stock reconciliation and administrative processing. Those costs were not voluntary or remote; they were practical consequences of the Defendant’s breaches.'],

        ['6.7 The fifth head of loss is management time. The Claimant’s operations director, customer account managers, stock control staff and finance team were required to investigate late deliveries, respond to customer complaints, arrange replacement stock, negotiate customer credits, review delivery logs and correspond with the Defendant. The Claimant claims a reasonable sum for that wasted management time.'],

        ['6.8 The sixth head of loss is reputational damage and customer relationship remediation. The Claimant does not advance a speculative claim for general loss of goodwill detached from evidence. It claims the measurable costs of customer appeasement, additional account management, service review meetings and commercial concessions made to preserve customer relationships affected by the Defendant’s performance failures.'],

        ['6.9 The losses are summarised as follows:'],

        {
          kind: 'table',
          caption: 'Schedule of loss',
          cols: ['Head of loss', 'Amount claimed'],
          rows: [
            ['Spoiled and rejected consignments', '£82,750'],
            ['Replacement refrigerated carriage', '£21,400'],
            ['Customer credits and service debits', '£18,650'],
            ['Disposal, handling and inspection costs', '£7,850'],
            ['Management time', '£9,350'],
            ['Customer remediation and account concessions', '£8,500'],
            ['Total', '£148,500']
          ]
        },

        ['6.10 The Claimant avers that each head of loss was caused by the Defendant’s breaches. But for the Defendant’s failure to deliver within the contractual windows, the relevant customers would not have rejected the consignments, the Claimant would not have required replacement carriage, the Claimant would not have issued the relevant credits, and the internal remedial work would not have been necessary.'],

        ['6.11 The Claimant took reasonable steps to mitigate its loss. It continued to use existing stock where possible, arranged replacement carriage only where necessary, negotiated customer credits to avoid larger termination or rejection claims, and sought operational explanations from the Defendant before commencing proceedings. The Defendant has not identified any realistic mitigation step which the Claimant failed to take.'],

        ['6.12 The Claimant will further contend that any limitation or exclusion clause relied upon by the Defendant does not defeat these losses. They were within the contractual risk allocation, were foreseeable, were supported by documents, and were expressly or impliedly contemplated by the indemnity and service failure provisions of the agreement.']
      ]
    },

    /* ---------- 7. INTEREST ---------- */
    {
      id: 'interest', title: '7 · Interest',
      paras: [
        ['7.1 The Claimant claims interest pursuant to section 35A of the Senior Courts Act 1981 at such rate and for such period as the Court thinks fit. The Claimant will contend that interest should run from the dates on which the relevant losses were incurred, alternatively from the midpoint of the period during which the losses accrued, alternatively from such date as the Court considers just.'],

        ['7.2 For the purposes of this pleading, the Claimant claims ', { c: 'C-17', t: 'interest at 8% per annum on £148,500 from 1 April 2024 to 30 May 2026, amounting to £25,710' }, '. The Claimant reserves the right to revise the interest calculation to reflect the precise dates on which individual losses were incurred and any payments, credits or adjustments established by disclosure.'],

        ['7.3 Interest is claimed because the Claimant has been kept out of money which, on its case, ought to have been paid by the Defendant by way of compensation for the pleaded breaches. The Defendant has had the benefit of non-payment while the Claimant has borne customer credits, replacement carriage invoices and internal remedial expense.'],

        ['7.4 Further or alternatively, the Claimant seeks interest at such commercial rate as the Court considers appropriate having regard to the nature of the transaction, the commercial status of the parties, the period of non-payment and the compensatory purpose of an award of pre-judgment interest.']
      ]
    },

    /* ---------- 8. REMEDY SOUGHT ---------- */
    {
      id: 'remedy', title: '8 · Remedy sought',
      paras: [
        ['8.1 The Claimant claims damages for breach of contract, alternatively damages for breach of duty, in respect of the losses pleaded above and particularised in Exhibit D (loss schedule). The Claimant seeks judgment for the pleaded principal sum, interest, costs and such further relief as the Court considers just.'],

        ['8.2 The Claimant seeks declarations that the Defendant was in material breach of the agreement by failing to deliver the eleven consignments within the contractual delivery windows, that the Defendant is not entitled to rely upon force majeure in respect of those breaches, and that the losses claimed were recoverable consequences of the Defendant’s failures.'],

        ['8.3 The Claimant seeks payment of ', { c: 'C-09b', t: 'the total outstanding of £184,500' }, '. The Claimant also seeks interest pursuant to section 35A of the Senior Courts Act 1981, continuing interest to judgment, and interest thereafter as applicable.'],

        ['8.4 Further, the Claimant seeks ', { c: 'C-12', t: 'specific performance of the carriage contract' }, ' in the form of such operational, record-production and compliance steps as the Court considers necessary, including provision of delivery logs, temperature records, route exception notes and telematics data relevant to the pleaded consignments.'],

        ['8.5 The Claimant seeks an order that the Defendant pay the Claimant’s costs of and occasioned by these proceedings, including the costs of investigating the breaches, preparing the loss schedule, corresponding prior to issue, and pursuing this claim.'],

        ['8.6 The Claimant further seeks such further or other relief as the Court deems fit. For the avoidance of doubt, ', { c: 'C-01', t: 'the Defendant must respond within 14 days of service' }, '.']
      ]
    },

    /* ---------- 9. STATEMENT OF TRUTH ---------- */
    {
      id: 'truth', title: '9 · Statement of truth',
      paras: [
        ['9.1 The Claimant believes that the facts stated in these Particulars of Claim are true. I understand that proceedings for contempt of court may be brought against anyone who makes, or causes to be made, a false statement in a document verified by a statement of truth without an honest belief in its truth.'],

        ['Signed: Eleanor Marsh, Director of ARTEMIS LOGISTICS LIMITED.']
      ]
    }
  ]
};

/* ============================================================
   Summary, categories, claims for the report
   ============================================================ */

export const SUMMARY_REPORT = {
  overall: 'Review needed', overallTier: 'high',
  claimsChecked: 142,
  verified: 89,
  partial: 18,
  unsupported: 14,
  citationRisks: 1,
  brokenLinks: 1,
  humanReview: 6,
  sections: 9,
  citationsFound: 24,
  sourcesFound: 31
};

export const CATEGORIES_REPORT = [
  { key: 'cit', agent: 'CIT', label: 'Fake citation',                count: 1, tier: 'critical' },
  { key: 'sup', agent: 'SUP', label: 'Source doesn’t support claim', count: 3, tier: 'high' },
  { key: 'jur', agent: 'JUR', label: 'Wrong jurisdiction',           count: 1, tier: 'high' },
  { key: 'law', agent: 'LAW', label: 'Outdated law',                 count: 1, tier: 'high' },
  { key: 'con', agent: 'CON', label: 'Internal contradiction',       count: 1, tier: 'critical' },
  { key: 'brk', agent: 'BRK', label: 'Broken source',                count: 1, tier: 'critical' },
  { key: 'spg', agent: 'SPG', label: 'Spelling, grammar & typos',    count: 1, tier: 'low' },
  { key: 'cal', agent: 'CAL', label: 'Calculation error',            count: 1, tier: 'high' },
  { key: 'prc', agent: 'PRC', label: 'Procedural overclaim',         count: 1, tier: 'high' },
  { key: 'rem', agent: 'REM', label: 'Remedy mismatch',              count: 1, tier: 'high' }
];

export const CLAIMS_REPORT = [
  {
    id: 'C-04', text: 'Marchetti v Crowne Holdings [2021] EWHC 4412 (Comm)', type: 'Citation',
    status: 'fake', agent: 'CIT',
    issue: 'No such case — citation does not exist',
    source: 'Not found (BAILII, Westlaw, ICLR)',
    fix: 'Remove the citation or replace with a real supporting authority before filing.',
    why: 'The neutral citation [2021] EWHC 4412 (Comm) resolves to no judgment. EWHC (Comm) numbering for 2021 does not reach 4412. No matching party names appear in any reporter.',
    output: 'Searched BAILII, Westlaw UK and the ICLR catalogue for "Marchetti" and for the neutral citation. Zero matches in either dimension. High confidence the authority is invented.',
    reviewed: 'BAILII · Westlaw UK · ICLR',
    evidence: '—', human: true,
    fixAction: {
      risk: 'assisted', kind: 'remove-or-replace',
      removeLabel: 'Remove the citation',
      inputLabel: 'Replace with a real authority',
      placeholder: 'e.g. Photo Production Ltd v Securicor Transport Ltd [1980] AC 827',
      explain: 'We cannot invent an authority — choose to remove the cite or paste a real one you intended.'
    }
  },
  {
    id: 'C-02', text: 'Smith v Jones [2019] establishes strict liability for late delivery', type: 'Legal proposition',
    status: 'failed', agent: 'SUP',
    issue: 'Real case, but it does not support this proposition',
    source: 'Smith v Jones [2019] EWCA Civ 88 (exists)',
    fix: 'Replace the authority, or soften to "is consistent with" and cite a case on point.',
    why: 'The cited case exists but concerns a limitation-period point. It makes no finding on strict liability for late delivery; the ratio is unrelated to the proposition.',
    output: 'Retrieved the judgment. Holding turns on s.14A Limitation Act and the date of knowledge. No passage supports strict liability for delivery timing. The pleaded use is unsupported.',
    reviewed: 'Smith v Jones [2019] EWCA Civ 88, paras 31–47',
    evidence: '—', human: true,
    fixAction: {
      risk: 'assisted', kind: 'input-required',
      inputLabel: 'Replace authority with a case on point',
      placeholder: 'e.g. The Achilleas [2008] UKHL 48 — remoteness of loss in carriage',
      explain: 'Smith v Jones exists but its ratio is on s.14A Limitation Act. Cite an authority that actually supports strict liability for late delivery.'
    }
  },
  {
    id: 'C-09', text: 'the sum of £148,500 … the total outstanding of £184,500', type: 'Internal consistency',
    status: 'contradicted', agent: 'CON',
    issue: 'The document states two different totals for the same debt',
    source: '§6.2 / §6.9 (table) vs §8.3',
    fix: 'Reconcile the figures; confirm which total is pleaded and amend throughout.',
    why: 'Section 6 pleads the principal loss as £148,500 (matching the loss schedule total in §6.9). Section 8.3 then asks the court to enter judgment for £184,500. Both cannot be correct; the discrepancy is £36,000.',
    output: 'Extracted all monetary amounts and cross-referenced by party and basis. Two mutually exclusive totals for the principal debt. Flagged as a contradiction the court will notice.',
    reviewed: '§6.2, §6.9 table, §8.3',
    evidence: 'Exhibit D loss schedule', human: true,
    fixAction: {
      risk: 'assisted', kind: 'pick-from',
      targets: ['C-09', 'C-09b'],
      options: [
        { value: 'the sum of £148,500', label: 'Use £148,500 (matches §6 loss schedule)' },
        { value: 'the total outstanding of £184,500', label: 'Use £184,500 (matches §8 prayer)' }
      ],
      allowCustom: true,
      customLabel: 'Or enter the correct total',
      customPlaceholder: 'e.g. the sum of £162,000'
    }
  },
  {
    id: 'C-10', text: 'see the carrier’s published tariff at northwall-freight.co.uk/tariff-2023', type: 'Citation',
    status: 'broken', agent: 'BRK',
    issue: 'Cited URL does not resolve',
    source: 'northwall-freight.co.uk/tariff-2023 — 404',
    fix: 'Replace with a stable source or exhibit the tariff as a document.',
    why: 'The referenced page returns 404. No archived copy is available. A live reference that cannot be opened is a filing risk.',
    output: 'Resolved the URL and checked the Wayback Machine. Page is gone and not archived. The factual assertion it supports is now unsourced.',
    reviewed: 'HTTP HEAD · Internet Archive',
    evidence: '—', human: false,
    fixAction: {
      risk: 'assisted', kind: 'input-required',
      inputLabel: 'Replace with a stable URL or exhibit reference',
      placeholder: 'e.g. see the carrier’s tariff exhibited at Exhibit "C"',
      explain: 'No archived copy exists. Either paste a working URL or refer to the tariff as an exhibit you will bundle.'
    }
  },
  {
    id: 'C-01', text: 'the Defendant must respond within 14 days of service', type: 'Procedure',
    status: 'unsupported', agent: 'PRC',
    issue: 'Deadline asserted as a rule but not proven',
    source: 'CPR 15.4 (14/28 days depending on acknowledgment)',
    fix: 'Rephrase as a requested deadline, or cite the rule that fixes it and the trigger date.',
    why: 'CPR sets the period for filing a defence by reference to acknowledgment of service, not a flat 14 days from service. As pleaded the deadline overstates the position.',
    output: 'Compared the pleaded period against CPR 15.4. The flat 14-day figure is not supported without an acknowledgment of service step. Risk of an overstated procedural claim.',
    reviewed: 'CPR Part 15',
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'the Defendant must acknowledge service within 14 days and file a Defence within 28 days of service (or 14 days where no acknowledgment is filed), pursuant to CPR 15.4'
    }
  },
  {
    id: 'C-05', text: 'applying the test in Donoghue, the carrier owed a delictual duty', type: 'Jurisdiction',
    status: 'jurisdiction', agent: 'JUR',
    issue: 'Scots-law framing used in an England & Wales claim',
    source: 'Matter jurisdiction: England & Wales',
    fix: 'Re-frame in the law of negligence for E&W; remove "delictual".',
    why: 'The claim is pleaded for England & Wales but uses Scots delict terminology. The duty analysis should be framed under English negligence principles.',
    output: 'Checked the stated jurisdiction against the cited framework. Terminology and route belong to Scots law. Mismatch with the matter jurisdiction.',
    reviewed: 'Matter metadata · pleaded framework',
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'applying the test in Donoghue v Stevenson, the carrier owed a duty of care'
    }
  },
  {
    id: 'C-06', text: 'under the Carriage of Goods Act provisions then in force', type: 'Current law',
    status: 'outdated', agent: 'LAW',
    issue: 'Vague reference to a superseded provision',
    source: 'No "Carriage of Goods Act" — likely Carriage of Goods by Sea Act 1971 / 1992',
    fix: 'Cite the current provision precisely and confirm transitional application to the contract date.',
    why: 'There is no statute called "the Carriage of Goods Act". The likely intended reference is the Carriage of Goods by Sea Act 1971 or 1992, depending on context. The 1971 Act has been amended; transitional application to a 2024 contract must be confirmed.',
    output: 'Traced the reference. No statute with the pleaded title exists in current force. The closest candidates are the 1971 and 1992 Carriage of Goods by Sea Acts; choose the correct one and cite it precisely.',
    reviewed: 'Statute status table',
    evidence: 'Contract (Exhibit A)', human: true,
    fixAction: {
      risk: 'assisted', kind: 'input-required',
      inputLabel: 'Cite the current provision precisely',
      placeholder: 'e.g. under section 2 of the Carriage of Goods by Sea Act 1992',
      confirmNote: 'Confirm transitional application — the contract was executed 3 March 2024.',
      explain: 'No statute with the pleaded title exists. Plead the correct instrument and confirm it governs the contract.'
    }
  },
  {
    id: 'C-12', text: 'specific performance of the carriage contract', type: 'Remedy',
    status: 'remedy', agent: 'REM',
    issue: 'Remedy does not fit the facts pleaded',
    source: 'Damages is the ordinary route for this breach',
    fix: 'Plead damages as the primary remedy; reserve specific performance only if adequacy is arguable.',
    why: 'Specific performance is exceptional and is not ordinarily ordered to compel an ongoing sequence of carriage services. For a series of completed late deliveries with quantifiable loss, damages is the expected and adequate remedy. Asking for specific performance here invites strike-out of that head.',
    output: 'Matched the remedy to the cause of action and facts. Specific performance is hard to sustain where the loss is monetary and quantified, and where the contract requires supervision of an ongoing performance. Likely to be challenged.',
    reviewed: 'Pleaded facts · prayer for relief',
    evidence: '—', human: false,
    fixAction: {
      risk: 'advisory', kind: 'advisory-only',
      suggestions: [
        'Plead damages as the primary remedy; the loss is monetary and quantifiable.',
        'Reserve specific performance only if you can argue damages are inadequate (rare in carriage).',
        'Consider whether declaratory relief about the validity of the carriage terms adds anything.'
      ],
      explain: 'Remedy choice is strategic. We won’t auto-edit the prayer for relief — review and decide.'
    }
  },
  {
    id: 'C-03', text: 'the Claimant sent three notices of default to the Defendant', type: 'Fact',
    status: 'evmissing', agent: 'SUP',
    issue: 'Only one of the three notices is exhibited in the bundle',
    source: 'Evidence bundle — one notice (24 May 2024)',
    fix: 'Exhibit the remaining notices, or amend to the number that can be proved.',
    why: 'The pleading asserts three notices (referencing Exhibits B1–B3); the uploaded bundle contains only the first (24 May 2024). The 18 July 2024 and 10 September 2024 notices are referenced but not exhibited and may be challenged.',
    output: 'Cross-checked the asserted count against the bundle. One notice located. Two unaccounted for. Factual assertion partially unsupported.',
    reviewed: 'Evidence bundle · §4.2–§4.4',
    evidence: 'Notice of default, 24 May 2024', human: false,
    fixAction: {
      risk: 'assisted', kind: 'pick-from',
      options: [
        { value: 'the Claimant sent one notice of default to the Defendant', label: 'Amend to one notice (only one is in evidence)' },
        { value: 'the Claimant sent three notices of default to the Defendant (Exhibits B1–B3)', label: 'Plead all three with the missing exhibits' }
      ],
      allowCustom: false
    }
  },
  {
    id: 'C-11', text: '"time was of the essence in every respect"', type: 'Quote',
    status: 'quote', agent: 'SUP',
    issue: 'Quote omits a qualifying clause from the contract',
    source: 'Contract clause 7.2',
    fix: 'Quote the full clause or note the qualification.',
    why: 'Clause 7.2 makes time of the essence only for the delivery window, not "in every respect". The truncation changes the meaning and overstates the obligation.',
    output: 'Located the source clause and compared verbatim. The omitted words narrow the obligation. Quote is accurate but out of context.',
    reviewed: 'Contract clause 7.2 (Exhibit A)',
    evidence: 'Contract (Exhibit A)', human: false,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: '"time was of the essence in relation to the delivery window"'
    }
  },
  {
    id: 'C-13', text: 'the carriage contract was executed on 3 March 2024', type: 'Fact',
    status: 'evidence', agent: 'SUP',
    issue: 'Confirmed against the executed contract',
    source: 'Contract, signature page',
    fix: '—',
    why: 'The execution date matches the signature page of the uploaded contract.',
    output: 'Matched the pleaded date to the exhibited contract. Consistent. No action required.',
    reviewed: 'Contract (Exhibit A)',
    evidence: 'Executed contract, signature page', human: false,
    fixAction: null
  },
  {
    id: 'C-14', text: 'late delivery occurred on 11 separate occasions', type: 'Fact',
    status: 'evidence', agent: 'SUP',
    issue: 'Supported by the delivery log',
    source: 'Delivery log (Exhibit C)',
    fix: '—',
    why: 'The delivery log records 11 deliveries outside the contractual window, consistent with the pleading.',
    output: 'Counted entries in the delivery log against the contractual window. 11 instances confirmed and tabulated at §3.14.',
    reviewed: 'Delivery log (Exhibit C) · §3.14',
    evidence: 'Delivery log', human: false,
    fixAction: null
  },
  {
    id: 'C-16', text: 'NORTHWALL FRIEGHT SERVICES LIMITED', type: 'Spelling',
    status: 'minor', agent: 'SPG',
    issue: 'Misspelling in the Defendant’s registered name',
    source: 'Companies House register: "Northwall Freight Services Limited"',
    fix: 'Correct "Frieght" to "Freight" throughout the document.',
    why: 'The Defendant’s registered name at Companies House is "Northwall Freight Services Limited". One reference in the document transposes "ei" for "ie". A misspelled party name in a court filing is grounds for objection.',
    output: 'Cross-checked the party name against Companies House. One occurrence of "Frieght" detected; correct spelling is "Freight".',
    reviewed: 'Companies House register',
    evidence: '—', human: false,
    fixAction: {
      risk: 'auto', kind: 'find-replace',
      find: 'FRIEGHT', replace: 'FREIGHT', scope: 'all', caseSensitive: false,
      explain: 'Find-and-replace across the whole document.'
    }
  },
  {
    id: 'C-17', text: 'interest at 8% per annum on £148,500 from 1 April 2024 to 30 May 2026, amounting to £25,710', type: 'Calculation',
    status: 'failed', agent: 'CAL',
    issue: 'Interest calculation overstates entitlement',
    source: 'Period: 789 days · principal: £148,500 · rate: 8% p.a.',
    fix: 'Recalculate: £148,500 × 8% × (789/365) = £25,673. The pleaded £25,710 is £37 over.',
    why: 'Reran the pre-judgment interest figure pleaded under s.35A Senior Courts Act 1981. The period from 1 April 2024 to 30 May 2026 is 789 days. At 8% per annum on a £148,500 principal, the correct figure is £25,673 — a £37 overstatement.',
    output: 'Recomputed the interest figure independently. The pleaded total is £37 too high. Suggest amending before service.',
    reviewed: 'Statement of case · damages schedule',
    evidence: '—', human: true,
    fixAction: {
      risk: 'auto', kind: 'replace-span',
      replacement: 'interest at 8% per annum on £148,500 from 1 April 2024 to 30 May 2026, amounting to £25,673',
      explain: '£148,500 × 8% × (789/365) = £25,673'
    }
  }
];

export const CLAIM_BY_ID_REPORT = CLAIMS_REPORT.reduce((acc, c) => { acc[c.id] = c; return acc; }, {});

/* Page numbers in the long-form report. ~2 paragraphs per page in print layout. */
export const CLAIM_PAGE_REPORT = {
  'C-01': 14,  /* §8.6 */
  'C-02': 11,  /* §5.10 */
  'C-03': 8,   /* §4.1 */
  'C-04': 11,  /* §5.11 */
  'C-05': 11,  /* §5.12 */
  'C-06': 11,  /* §5.13 */
  'C-09': 12,  /* §6.2 */
  'C-09b': 14, /* §8.3 */
  'C-10': 11,  /* §5.15 */
  'C-11': 3,   /* §2.7 */
  'C-12': 14,  /* §8.4 */
  'C-13': 3,   /* §2.1 */
  'C-14': 5,   /* §3.2 */
  'C-16': 2,   /* §1.6 */
  'C-17': 14   /* §7.2 */
};

export function refOfReport(claimId) {
  const p = CLAIM_PAGE_REPORT[claimId];
  return p ? 'Page ' + p + ' · ' + claimId : claimId;
}

export function claimByIdReport(id) {
  if (!id) return null;
  if (id === 'C-09b') id = 'C-09';
  return CLAIM_BY_ID_REPORT[id] || null;
}
