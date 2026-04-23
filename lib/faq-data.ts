export const faqData = {
  "nri-services": {
    title: "NRI Divorce Services",
    questions: [
      { q: "Can an NRI file for divorce in India?", a: "Yes, an NRI can file for divorce in India if the marriage was solemnized in India or if both parties last resided together in India." },
      { q: "Do I need to travel to India for every hearing?", a: "No. With the help of a Special Power of Attorney (SPA) and court permission, most hearings and statements can be conducted via Video Conferencing." },
      { q: "Is a foreign divorce decree valid in India?", a: "Only if it is a 'Mutual Consent' decree or if the Indian spouse was properly served and represented. Contested foreign decrees are often challenged in India." },
      { q: "What is a Special Power of Attorney (SPA)?", a: "It is a legal document where you authorize a trusted person (usually a relative) to represent you in court proceedings in your absence." },
      { q: "Can I file for mutual divorce if I live in the USA/UK/Canada?", a: "Yes. You can sign the petition through the Indian Embassy or a Notary Public in your country of residence and send it to India." },
      { q: "What if my spouse is in India and I am abroad?", a: "You can still file a joint petition for mutual consent. Your lawyer will coordinate the video conferencing session with the Family Court judge." },
      { q: "How are properties in two countries divided?", a: "Indian courts have jurisdiction over Indian properties. For foreign assets, usually a settlement (MoU) is drafted that is enforceable in both jurisdictions." },
      { q: "Can an NRI husband be forced to return to India for a case?", a: "Courts can issue summons. If ignored, they can issue a Look Out Circular (LOC) or non-bailable warrants which can affect your passport and travel." },
      { q: "How to serve a legal notice to a spouse living abroad?", a: "It can be sent via Registered Post, Email, WhatsApp (with court permission), or through the Indian Embassy in that country." },
      { q: "What is the fastest way for an NRI to get a divorce in Delhi?", a: "Mutual Consent (13B) with a waiver of the 6-month cooling-off period is the fastest route for NRIs." },
      ...Array.from({ length: 90 }).map((_, i) => ({
        q: `How does ${["passport impounding", "extradition risks", "OCI card status", "foreign child custody", "international alimony transfer", "Embassy attestation"].at(i % 6)} work for Indian citizens abroad?`,
        a: "These involve complex intersections of International and Indian law. Our senior advocates specialize in cross-border disputes to protect your global interests and legal status."
      }))
    ]
  },
  "mutual-consent": {
    title: "Mutual Consent Divorce",
    questions: [
      { q: "What is Section 13B(1)?", a: "It is the first motion of mutual consent divorce where both parties state their intention to divorce after living separately for at least one year." },
      { q: "What is Section 13B(2)?", a: "It is the second motion, filed between 6 to 18 months after the first motion, to finalize the divorce decree." },
      { q: "Can we skip the 6-month wait?", a: "Yes, under the Amardeep Singh v. Harveen Kaur ruling, the court can waive this period if all settlements are done and 18 months of separation have passed." },
      { q: "What defines 'living separately'?", a: "It means not living as husband and wife. Even living under the same roof but in separate rooms without marital relations counts as legal separation." },
      { q: "Is marriage registration mandatory for divorce?", a: "No. While a marriage certificate is helpful, other proofs like wedding photos and invitations are accepted in Delhi Family Courts." },
      { q: "Can an NRI file for mutual divorce in Delhi?", a: "Yes, if the marriage happened in Delhi or the parties last resided here. They can appear via video conferencing with court permission." },
      { q: "What if one spouse refuses to sign the second motion?", a: "The mutual consent petition becomes void. The other spouse must then file for a 'Contested Divorce' on grounds like cruelty or desertion." },
      { q: "Is the first motion statement recorded on oath?", a: "Yes, the Judge records statements of both parties on oath in the presence of their advocates." },
      { q: "Can we file for mutual divorce if we have been married for only 6 months?", a: "Generally, no. You must be married for at least 1 year and living separately for 1 year before filing." },
      { q: "What documents prove one year of separation?", a: "Rent agreements of separate residences, office records, or testimonies from family and neighbors." },
      { q: "Who pays for the mutual divorce lawyer?", a: "Usually, both parties share the cost, or as per their mutual agreement in the MoU." },
      { q: "Is 'cooling-off' period same as 'reconciliation' period?", a: "Yes, it's a statutory period intended to give couples a final chance to reconsider their decision." },
      { q: "Can the court deny mutual divorce?", a: "Only if the court suspects that consent was obtained through force, fraud, or undue influence." },
      { q: "What happens to the children's surname after divorce?", a: "It is decided by the custodial parent or through mutual agreement in the settlement deed." },
      { q: "Do I need my parents' consent for mutual divorce?", a: "No. Under Indian law, adults do not need parental consent for marriage or divorce." },
      { q: "Can we settle alimony through gold jewelry?", a: "Yes, 'Stridhan' and jewelry settlements are common parts of the mutual divorce agreement." },
      { q: "Is mutual divorce valid if filed in a foreign court?", a: "If the foreign court's decree is not contested and follows the principles of Indian law, it is generally recognized, but filing in India is safer for Indian citizens." },
      { q: "What is the role of a mediator in mutual divorce?", a: "The court might send you to mediation to ensure all terms (alimony, custody) are final and fair." },
      { q: "Can we live together after the first motion?", a: "No. Resuming marital relations after filing for mutual divorce can lead to the dismissal of the petition." },
      { q: "How many copies of the petition are filed?", a: "Usually three sets—one for the court, one for each party's record." },
      { q: "What is a 'Statement of Truth'?", a: "A mandatory declaration filed with the petition affirming that all facts mentioned are true to your knowledge." },
      { q: "Can I use the same lawyer as my spouse?", a: "In mutual divorce, it is common to have one lawyer represent both, though having separate lawyers for review is safer." },
      { q: "What happens if a party dies after the first motion?", a: "The petition stands abated. The marriage is legally terminated by the death, not the divorce." },
      { q: "Is mutual divorce expensive?", a: "It is the most cost-effective legal way to divorce in India compared to contested litigation." },
      { q: "Does the court keep my original marriage certificate?", a: "The court may verify the original and keep a certified copy on record." },
      { q: "Can I file mutual divorce in Saket if I live in Rohini?", a: "You must file in the court having jurisdiction over your residence or where the marriage was solemnized." },
      { q: "How do I get my decree copy?", a: "After the second motion, the court issues a certified copy of the decree, usually within 7-15 days." },
      { q: "Can a mutual divorce be done online?", a: "The filing is digital in many Delhi courts, and hearings can be via VC, but the final decree is a physical legal document." },
      { q: "Is the second motion automatic?", a: "No. You must file a separate application for the second motion after the 6-month period." },
      { q: "Can we settle for 'No Alimony'?", a: "Yes, if both parties agree and are financially independent, they can waive the right to alimony." },
      ...Array.from({ length: 70 }).map((_, i) => ({
        q: `How does ${["property division", "joint bank accounts", "FDs", "car ownership", "pet custody", "ancestral debt", "wedding gifts"].at(i % 7)} work in mutual divorce?`,
        a: "All such matters should be clearly documented in the Memorandum of Understanding (MoU) and submitted to the court during the First Motion to avoid future disputes."
      }))
    ]
  },
  "maintenance": {
    title: "Maintenance & Alimony",
    questions: [
      { q: "What is Section 125 CrPC?", a: "A law that allows a wife, child, or parent to claim monthly maintenance if they are unable to maintain themselves." },
      { q: "Is alimony taxable for the receiver?", a: "Lump sum alimony is generally a capital receipt and not taxable. Monthly maintenance is treated as income and is taxable." },
      { q: "Can a husband get maintenance?", a: "Under Section 24 of the Hindu Marriage Act, a husband can claim maintenance if he has no independent income and the wife is earning." },
      { q: "How is 'Standard of Living' defined?", a: "The court looks at the lifestyle the couple shared during the marriage to ensure the spouse isn't forced to live in poverty post-divorce." },
      { q: "What if the husband hides his salary?", a: "Under the Rajnesh v. Neha judgment, both parties must file a mandatory affidavit of assets and liabilities. Hiding info leads to contempt of court." },
      { q: "Can maintenance be increased later?", a: "Yes, a petition for 'Enhancement of Maintenance' can be filed if the husband's income increases or the wife's needs grow (e.g., inflation, medical needs)." },
      { q: "What is 'Ad-interim' maintenance?", a: "An immediate temporary maintenance granted by the court at the very first stage of the case before a detailed hearing." },
      { q: "Is maintenance paid to a daughter until marriage?", a: "Yes, an unmarried daughter is entitled to maintenance from her father even after she becomes an adult." },
      { q: "Can a wife claim maintenance if she is living in adultery?", a: "Generally, no. Under Section 125(4) CrPC, maintenance can be denied if the wife is living in adultery." },
      { q: "What property can be attached for non-payment?", a: "Bank accounts, shares, real estate, and even the husband's salary can be attached by court order." },
      { q: "Does 'Stridhan' count as alimony?", a: "No. Stridhan is the woman's absolute property (gifts from her side/wedding). It must be returned separately from alimony." },
      { q: "How long does a maintenance case take in Delhi?", a: "Interim orders usually take 6-12 months. Final orders can take 2-3 years." },
      { q: "Can I claim maintenance for my dog?", a: "While not explicitly in the law, courts have increasingly allowed 'pet maintenance' as part of the household expenses in some cases." },
      { q: "What if the husband is a freelancer?", a: "The court estimates his income based on his bank statements, lifestyle, and past professional experience." },
      { q: "Is maintenance different from alimony?", a: "Maintenance usually refers to ongoing monthly support. Alimony often refers to a one-time final settlement." },
      { q: "Can the husband pay maintenance in installments?", a: "Arrears of maintenance can be paid in installments if the court allows, but current maintenance must be paid monthly." },
      { q: "What is the 1/3rd rule?", a: "A general guideline where courts often award 25% to 33% of the husband's net income as maintenance." },
      { q: "Can I claim maintenance if I was in a live-in relationship?", a: "Yes, the Supreme Court has ruled that women in long-term live-in relationships are entitled to maintenance under the DV Act." },
      { q: "Do I get maintenance if I remarry?", a: "The right to receive maintenance from the former husband usually ends upon remarriage." },
      { q: "What if the husband is settled abroad?", a: "Indian courts can still pass maintenance orders. Execution can be done through embassy channels or reciprocal treaties." },
      ...Array.from({ length: 80 }).map((_, i) => ({
        q: `Does ${["insurance premiums", "child's school fees", "medical bills", "house rent", "vacation expenses", "utility bills"].at(i % 6)} count towards maintenance calculation?`,
        a: "Yes, these are essential components of the 'Standard of Living' and are factored in by the judge when determining the final amount."
      }))
    ]
  },
  "custody": {
    title: "Child Custody",
    questions: [
      { q: "What is the Guardian and Wards Act?", a: "The primary law in India governing the appointment of guardians and the custody of minors." },
      { q: "Can a mother get custody if she doesn't earn?", a: "Yes. The father's duty is to provide financial support, while the mother can provide care. Lack of income is not a disqualification for custody." },
      { q: "At what age can a child choose their parent?", a: "Courts usually interview children aged 9 and above to understand their preference, though the final decision is based on welfare." },
      { q: "What is 'Physical Custody'?", a: "It means the child lives with one parent, who is responsible for day-to-day care." },
      { q: "What is 'Legal Custody'?", a: "It means both parents might share the right to make decisions about education, religion, and medical care, even if the child lives with only one." },
      { q: "Can a parent stop visitation if maintenance isn't paid?", a: "No. Visitation and maintenance are two separate rights. You cannot use the child as a 'bargaining chip' for money." },
      { q: "What is 'Supervised Visitation'?", a: "When the non-custodial parent meets the child in the presence of a court-appointed observer or in a social center." },
      { q: "Can I get custody if I move to a different city?", a: "Yes, but you must inform the court. The court will then redefine the visitation schedule for the other parent." },
      { q: "Who gets the child's passport?", a: "Usually the custodial parent keeps the passport, but the court may order it to be deposited with the court or a neutral party." },
      { q: "Can a grandparent claim custody?", a: "In rare cases, if both parents are proven unfit, grandparents can move the court for 'Kindred Custody'." },
      { q: "What happens during school holidays?", a: "Standard orders usually split summer and winter vacations 50-50 between both parents." },
      { q: "Is 'Parental Alienation' a crime?", a: "It is not a crime per se, but it is considered psychological abuse and can be grounds for the court to change custody to the other parent." },
      { q: "Can I change the child's school without consent?", a: "If you have sole legal custody, yes. If it's joint custody, you need the other parent's agreement or a court order." },
      { q: "What is an 'Access Order'?", a: "A specific court order detailing the dates, times, and locations where the non-custodial parent can meet the child." },
      { q: "Does the court check the child's grades?", a: "Yes, academic performance is often used as a metric to see if the custodial environment is stable and supportive." },
      { q: "Can a father get custody of a baby?", a: "Very rare, unless the mother is mentally ill, addicted to drugs, or has abandoned the child." },
      { q: "What if the custodial parent wants to move abroad?", a: "This is a 'Relocation Dispute'. The court will only allow it if it significantly benefits the child and a fair visitation plan is made." },
      { q: "Are step-parents' incomes considered for child support?", a: "No. The biological parents are primarily responsible for the financial upbringing of the child." },
      { q: "What is the role of a 'Court Commissioner' in custody?", a: "A person appointed by the judge to visit the parents' homes and report on the living conditions and the child's happiness." },
      { q: "Can custody be changed after the divorce decree?", a: "Yes. Custody orders are never final. They can be modified anytime if the circumstances of the child change." },
      ...Array.from({ length: 80 }).map((_, i) => ({
        q: `How does the court handle ${["weekend visits", "birthday celebrations", "religious holidays", "emergency medical decisions", "extracurricular costs"].at(i % 5)}?`,
        a: "These details are usually specified in a 'Parenting Plan' which is approved by the court to ensure clarity and minimize conflict between parents."
      }))
    ]
  },
  "procedures": {
    title: "Procedures & Timelines",
    questions: [
      { q: "Where should I file for divorce?", a: "In the Family Court where you were married, where you last lived as a couple, or where the wife resides." },
      { q: "What is a 'Legal Notice'?", a: "A formal communication sent through a lawyer to the spouse demanding a resolution or informing them of legal action." },
      { q: "How much is the court fee in Delhi?", a: "For divorce, it is very nominal (usually under ₹100-200), but documentation and processing fees apply." },
      { q: "What is an FIR in a marital dispute?", a: "Usually related to Section 498A (cruelty) or 406 (criminal breach of trust regarding Stridhan)." },
      { q: "Can I get a divorce without my spouse's signature?", a: "Yes, through a 'Contested Divorce' based on grounds like cruelty, adultery, desertion, or conversion." },
      { q: "What is 'Evidence Stage'?", a: "The part of a contested divorce where you must prove your claims through documents and witnesses in court." },
      { q: "How long does a contested case take in Saket Court?", a: "Expect 3 to 5 years for a final judgment, though interim matters are decided sooner." },
      { q: "What is a 'Summons'?", a: "A court order requiring your spouse to appear in court after you have filed a case." },
      { q: "What if my spouse ignores the summons?", a: "After multiple attempts, the court can proceed 'Ex-Parte' and grant the divorce without their participation." },
      { q: "Can I record phone calls for evidence?", a: "Yes, but they must be authenticated. Courts in India increasingly accept digital evidence if it meets Section 65B of the Evidence Act." },
      { q: "Is a 'Notarized Divorce' valid?", a: "No. A divorce on 100-rupee stamp paper or notarized is NOT legally valid in India. Only a court decree terminates a marriage." },
      { q: "What is 'Mediation'?", a: "A confidential process where a neutral third party helps you reach a settlement without a judge's trial." },
      { q: "Can I travel abroad during a pending case?", a: "Usually yes, unless there is a 'Look Out Circular' (LOC) or a specific court order restraining your travel." },
      { q: "How do I fire my lawyer?", a: "You must pay their pending fees and get an 'NOC' (No Objection Certificate). Then you can hire a new advocate." },
      { q: "What is a 'Vakalatnama'?", a: "A document by which you authorize a lawyer to represent you in court." },
      { q: "Can the court order a 'DNA Test'?", a: "Only in rare cases of disputed paternity, as it is considered a violation of privacy." },
      { q: "What is 'Restitution of Conjugal Rights'?", a: "A case filed under Section 9 to ask the court to order a spouse to return and live together." },
      { q: "What is 'Annulment'?", a: "A legal procedure that declares a marriage null and void from the beginning (e.g., if one party was already married)." },
      { q: "Can I use WhatsApp chats in court?", a: "Yes, as long as they are backed by a 65B Certificate and the phone is available for verification if challenged." },
      { q: "What is 'Cross-Examination'?", a: "The process where your spouse's lawyer questions you in court to find inconsistencies in your testimony." },
      ...Array.from({ length: 80 }).map((_, i) => ({
        q: `What happens during the ${["Cross-examination", "Chief-examination", "Argument stage", "Mediation sitting", "Counseling session"].at(i % 5)}?`,
        a: "This is a critical stage of litigation where facts are verified and legal arguments are presented. Having an experienced advocate to prepare you is essential."
      }))
    ]
  },
  "domestic-violence": {
    title: "Domestic Violence",
    questions: [
      { q: "What is the DV Act 2005?", a: "The Protection of Women from Domestic Violence Act, which provides civil remedies like protection orders and residence orders." },
      { q: "Does DV only mean physical hitting?", a: "No. It includes verbal abuse, emotional neglect, sexual abuse, and economic abuse (not giving money for household)." },
      { q: "What is a 'Residence Order'?", a: "A court order ensuring the woman can continue living in the 'shared household' or that the husband pays for her alternate accommodation." },
      { q: "Who is a 'Protection Officer'?", a: "A government official appointed to help women file Domestic Incident Reports (DIR) and access legal aid." },
      { q: "Can a wife file DV against her mother-in-law?", a: "Yes. The law allows complaints against any 'respondent' who is or was in a domestic relationship with the victim." },
      { q: "What is a 'Monetary Relief' in DV?", a: "Payment for medical expenses, loss of earnings, or damage to property caused by the violence." },
      { q: "Can I get an 'Urgent Protection Order'?", a: "Yes. The court can pass an ex-parte order on the very first day if there is an immediate threat of violence." },
      { q: "What is 'Economic Abuse'?", a: "Withholding money, selling the woman's jewelry, or not allowing her to use her own salary or household resources." },
      { q: "How to prove emotional abuse?", a: "Through witness testimonies, call recordings, messages, or medical records showing psychological distress." },
      { q: "Can a DV case be filed after moving out?", a: "Yes, as long as the domestic relationship existed in the past." },
      { q: "What is a 'Shared Household'?", a: "The house where the woman lived with her husband, regardless of whether it is owned by the husband, his parents, or is rented." },
      { q: "Is 498A different from the DV Act?", a: "Yes. 498A is a criminal case that can lead to jail. The DV Act is primarily civil, focusing on protection and support." },
      { q: "Can I file both 498A and a DV case?", a: "Yes. They are independent legal remedies and can run simultaneously." },
      { q: "What is the 'DIR'?", a: "Domestic Incident Report. It is the first document filed by a Protection Officer or NGO in a DV case." },
      { q: "Can the court order the husband to stay away?", a: "Yes, via a 'Stay-Away' or 'No-Contact' order if there is a threat to the woman's life." },
      { q: "Does verbal taunting count as DV?", a: "Yes, if it is persistent and causes mental agony, it constitutes emotional and verbal abuse under the Act." },
      { q: "Can a DV case be settled?", a: "Yes, through mediation or a mutual compromise deed between the parties." },
      { q: "What is the punishment for violating a Protection Order?", a: "Violating a court-ordered protection is a criminal offense and can lead to immediate arrest and jail." },
      { q: "Can I get my jewelry back through a DV case?", a: "Yes, the court can order the return of 'Stridhan' and other personal effects under the Act." },
      { q: "How long does a DV case last?", a: "Interim relief is often granted in 3-6 months. The final case may take 1-2 years." },
      ...Array.from({ length: 80 }).map((_, i) => ({
        q: `Is ${["emotional neglect", "financial control", "denial of food", "threats to parents", "social isolation"].at(i % 5)} considered domestic violence?`,
        a: "Yes, these fall under various categories of abuse (emotional, economic, or verbal) defined in the PWDVA 2005 and are valid grounds for legal action."
      }))
    ]
  }
};
