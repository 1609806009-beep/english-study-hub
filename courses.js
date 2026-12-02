// 原创练习；非考试真题、非用户教材原文。
const mk=(id,sub,module,title,steps)=>({id,sub,module,title,steps,source:'原创专项练习'});
const st=(name,min,prompt,key,extra={})=>({name,min,prompt,key,...extra});
const COURSES=[
mk('t1',0,'改错与翻译','语法基础：非谓语与搭配',[
st('主动回忆',10,'默写：避免做某事；建议某人做某事；有助于提高效率；独立思考的能力。','avoid doing; advise sb. to do; contribute to improving efficiency; the ability to think independently'),
st('改错',15,'1. Students should avoid to rely on technology.\n2. Teachers advise students developing good habits.\n3. This measure contributes to improve learning efficiency.\n4. One of the challenges are limited resources.','1 avoid relying; 2 advise students to develop; 3 contributes to improving; 4 is。avoid 后接动名词；contribute to 中 to 是介词；one 为单数。'),
st('翻译',20,'1. 大学应该培养学生独立解决问题的能力。\n2. 虽然技术能够提高学习效率，但学生不应该过度依赖它。\n3. Although digital tools make information more accessible, they do not necessarily improve critical thinking.','1 Universities should cultivate students’ ability to solve problems independently.\n2 Although technology can improve learning efficiency, students should not rely on it excessively.\n3 尽管数字工具让信息更容易获取，但它们并不一定能提高批判性思维能力。'),
st('订正与迁移',15,'不看答案重写错句；用 contribute to / ability to 各造一句。记录耗时和仍不理解的规则。','示例：Regular feedback contributes to improving teaching quality. Practical experience develops students’ ability to communicate effectively.')]),
mk('t2',0,'讲座听力','Mini-lecture：学习策略',[
st('听前准备',5,'预测主题词：retrieval, spacing, feedback。写下你预期的两个要点。','retrieval 主动提取；spacing 间隔；feedback 反馈。'),
st('讲座听力',20,'听讲座，不看文字稿，填空：1 Active recall means retrieving information from ____. 2 Spacing distributes practice over ____. 3 Feedback helps identify ____. 4 Learning should be judged by the ability to ____ knowledge.','1 memory; 2 time; 3 errors; 4 apply。系统朗读为模拟训练，不是真题音频。',{audio:'Today we will discuss three effective learning strategies. First, active recall means retrieving information from memory instead of simply rereading notes. This process helps learners identify gaps in understanding. Second, spacing distributes practice over time. Returning to a topic after an interval helps strengthen long-term memory. Third, feedback helps identify errors and improve performance. In the end, learning should be judged by the ability to apply knowledge, not by the number of pages read.'}),
st('长难句与复述',20,'翻译：Returning to a topic after an interval helps strengthen long-term memory. 用英文复述三个要点，每点一句。','间隔一段时间后重新学习某个主题有助于强化长期记忆。复述包含 active recall, spacing, feedback。'),
st('订正',15,'核对听力答案，重听错题并写下拼错的词。','只默写错词；不抄全文。')]),
mk('t3',0,'写作','材料作文：实践能力',[
st('阅读材料与立意',10,'材料A：课堂提供理论知识。材料B：实践使学生获得反馈，但实践不能取代系统学习。请列出观点和两个论证机制。','可取立场：理论与实践互补。机制：应用知识、发现不足、调整策略。'),
st('写作',30,'以 Theory and Practice in University Education 为题，写约200—300词练习稿；概括材料观点，提出自己的立场并论证。','参考思路：University education should integrate theoretical learning with practical experience. Theory provides a framework for understanding problems, while practice allows students to test that understanding in real situations. Through timely feedback, students can identify gaps in their knowledge and refine their skills. Practical activities, however, should not replace systematic study. Instead, universities should design opportunities that connect both forms of learning.'),
st('订正与归档',20,'检查主谓、并列、冠词、搭配和论证。可复制AI批改请求；将修改后的全文存入范文栏。','自查：每段有观点和机制；avoid doing；put knowledge into practice；receive timely feedback。')]),
mk('t4',0,'采访听力与阅读','Interview：数字技能',[
st('采访听力',20,'听后回答：1 What problem does the guest identify? 2 Why are digital skills important? 3 What should universities avoid?','1 A gap between coursework and practical needs. 2 They help graduates adapt to changing workplaces. 3 Treating technology as a substitute for critical thinking.',{audio:'Interviewer: What is the main challenge facing graduates today? Guest: There is often a gap between coursework and practical needs. Interviewer: Why do digital skills matter? Guest: They help graduates adapt to changing workplaces. However, universities should avoid treating technology as a substitute for critical thinking. Interviewer: What would you suggest? Guest: Give students opportunities to solve real problems and reflect on feedback.'}),
st('阅读与翻译',20,'Some employers value adaptability more than familiarity with a particular tool, because technology changes rapidly. However, this does not mean that technical training is unnecessary.\n回答：作者是否反对技术培训？翻译全文。','否。作者强调适应能力，但不否定技术培训。一些雇主比起熟悉某一特定工具，更重视适应能力，因为技术变化迅速。然而，这并不意味着技术培训没有必要。'),
st('改错与复盘',20,'改错：An increasing number of student have access to new equipments. 解释冠词、可数性及主谓。复述采访。','students；equipment（或 pieces of equipment）；have 正确。')]),
mk('c1',1,'汉译英','政策表达：资源配置',[
st('搭配回忆',20,'默写：合理配置资源；重点项目；降低融资成本；取得预期成效；满足实际需求。','allocate resources appropriately; key projects; reduce financing costs; achieve the desired results; meet actual needs'),
st('句式分析',20,'拆解“政策能否取得预期成效，既取决于政策设计，也取决于执行过程中资源是否得到合理配置”。标出主语和两个并列成分。','Whether a policy achieves the desired results depends on both its design and whether resources are allocated appropriately during implementation.'),
st('汉译英',30,'1. 应根据各地区的实际需求优化公共服务资源配置。\n2. 为促进有效投资，政府将更多资金投向重点项目。\n3. 通过降低融资成本，相关措施有助于企业更新设备。','1 The allocation of public service resources should be optimized according to the actual needs of different regions.\n2 To promote effective investment, the government will allocate more funds to key projects.\n3 By reducing financing costs, these measures help businesses upgrade their equipment.'),
st('英译汉',30,'Funds allocated to eligible projects should be made available promptly. By easing financing constraints, the program aims to encourage more productive investment and improve the efficiency of public services.','分配给符合条件项目的资金应及时落实到位。该计划旨在通过缓解融资约束，促进更具生产效益的投资，提高公共服务效率。'),
st('订正归纳',20,'不看答案重译一题；整理 allocate funds to, contribute to, help sb. do 的差异。','allocate A to B；contribute to + 名词/doing；help sb. (to) do。')]),
mk('c2',1,'英译汉','长难句：逻辑与主语',[
st('结构识别',20,'找主干：Whether the policy will achieve its intended objectives depends largely on the capacity of local institutions to implement it effectively.','主语 whether 从句；谓语 depends on；capacity to implement；it 指政策。'),
st('英译汉',30,'While digital services have improved access to information, their benefits are not equally shared by all communities. Local institutions need to address differences in infrastructure and skills before such services can reach their full potential.','尽管数字服务改善了信息获取条件，但并非所有社区都能平等受益。当地机构需要解决基础设施和技能方面的差异，数字服务才能充分发挥潜力。'),
st('汉译英',30,'通过完善公共服务体系，可以进一步缩小地区间的发展差距。应为基层机构提供更多专业培训机会。','Improving the public service system can further narrow regional development gaps. More opportunities for professional training should be provided to local institutions.'),
st('句式迁移',20,'用 whether, while, before 各造一句，注意逻辑关系。','whether 引导名词性从句；while 表对比或时间；before 表先决时序。'),
st('订正',20,'逐句比较逻辑主语、动作、修饰、程度及术语。保存自己的修订稿。','不要机械保留英文被动；检查 may, largely, not equally 等限定词。')]),
mk('c3',1,'汉译英','产业升级与设备更新',[
st('术语',20,'默写：设备更新；产业升级；提高生产效率；落实资金；符合条件的项目。','equipment upgrades; industrial upgrading; improve production efficiency; make funds available; eligible projects'),
st('句式',20,'比较 increase by / increase to；help sb. do / contribute to doing。造句。','by 表增长幅度；to 表最终数值。'),
st('汉译英',30,'为帮助中小企业更新生产设备，应优化融资服务，并确保相关资金得到有效使用。','To help small and medium-sized enterprises upgrade their production equipment, financing services should be improved and relevant funds should be used effectively.'),
st('英译汉',30,'Targeted financing measures can enable firms to replace outdated equipment, reduce operating costs and improve energy efficiency. Their effectiveness depends on timely implementation and appropriate oversight.','有针对性的融资措施能够帮助企业更换老旧设备、降低运营成本并提高能源利用效率。措施成效取决于及时落实和适当监管。'),
st('订正',20,'重译；检查动词并列、equipment 可数性及 policy/measures 的语义。','replace equipment; reduce costs; improve efficiency。')]),
mk('c4',1,'英译汉','教育与医疗公共服务',[
st('词汇',20,'默写：医疗服务可及性；专业培训；资源不足；满足需求。','access to healthcare; professional training; limited resources; meet demand'),
st('长难句',20,'Providing equal access to services does not necessarily guarantee equal outcomes. 分析主语、谓语、not necessarily。','动名词短语作主语；does not necessarily 表不一定。'),
st('英译汉',30,'Improving access to healthcare requires more than the expansion of facilities. It also requires investment in staff training, effective coordination and clear communication with patients.','改善医疗服务可及性不仅需要扩建设施，还需要投入人员培训，加强有效协调并与患者开展清晰沟通。'),
st('汉译英',30,'为提高服务质量，应加强工作人员培训，并根据患者的实际需求提供信息和指导。','To improve service quality, staff training should be strengthened, and information and guidance should be provided according to patients’ actual needs.'),
st('订正',20,'比较 improve access to, provide sth. to/for sb., invest in；重写错句。','access to；provide sb. with sth.；invest in + 名词。')]),
mk('m1',2,'单词与临床表达','体格检查：触诊与压痛',[
st('先测',5,'互译：palpation, tender, vital signs, 肿胀；触诊（动词）。','palpation /pælˈpeɪʃən/ 触诊；tender /ˈtendər/ 有压痛的；vital signs 生命体征；swelling 肿胀；palpate /ˈpælpeɪt/ 触诊。'),
st('医学词汇与表达',7,'palpate → palpation；tender → tenderness。翻译：The abdomen is soft with no tenderness on palpation.','腹部柔软，触诊无压痛。palpation 为名词；tenderness 为不可数名词。'),
st('患者与医生沟通',5,'患者：我按这里的时候会疼吗？医生记录：右下腹有压痛。用英文表达。','Does it hurt when I press here? / Tenderness is present in the right lower abdomen.'),
st('订正',3,'遮住答案默写 palpation 和 tenderness。','注意词形；这是原创临床练习，不是教材原词表。')]),
mk('m2',2,'医学写作','SOAP：主观与客观记录',[
st('先测',5,'写出 SOAP 四个字母全称；区分 patient reports 与 examination reveals。','Subjective, Objective, Assessment, Plan。前者为患者报告，后者为检查发现。'),
st('临床情境',7,'患者诉咳嗽两天。体温37.2°C。用英语写 S 和 O 两条记录。','S: The patient reports a cough for two days. O: Temperature: 37.2°C. 不补造其他检查结果。'),
st('患者表达',5,'用通俗英语询问咳嗽持续时间、是否伴呼吸困难。','How long have you had the cough? Have you had any difficulty breathing?'),
st('订正',3,'区分症状与客观体征，回顾 report / reveal。','不根据单一症状自行诊断。')]),
mk('m3',2,'临床表达','采血与检查',[
st('先测',5,'互译：venipuncture, fingerstick, oral medication, blood sample, negative result。','静脉穿刺、指尖采血、口服药物、血液样本、阴性结果。'),
st('词根与词形',7,'ven- 静脉；puncture 穿刺。区分 venous / venipuncture；fingerstick 复数。','venous /ˈviːnəs/ 静脉的；venipuncture /ˈviːnɪˌpʌŋktʃər/；fingersticks。'),
st('沟通',5,'用通俗英语告知：我们将从您的手臂静脉采集少量血液。','We will take a small sample of blood from a vein in your arm.'),
st('订正',3,'不看答案重译，记住 take a blood sample。','采血动作不能遗漏。')]),
mk('m4',2,'患者沟通','眼部检查与患者说明',[
st('先测',5,'互译：cornea, conjunctiva, sclera, iris。','cornea /ˈkɔːrniə/ 角膜；conjunctiva /ˌkɑːndʒʌŋkˈtaɪvə/ 结膜；sclera /ˈsklɪrə/ 巩膜；iris /ˈaɪrɪs/ 虹膜。'),
st('医学表达',7,'解释 conjunctival injection 与 conjunctivitis 的区别；复数 conjunctivae。','conjunctival injection 是结膜充血体征；conjunctivitis 是结膜炎诊断，不可直接等同。'),
st('患者与医生',5,'医生记录：左眼结膜充血。患者表达：您左眼的眼白看起来有些发红。','Conjunctival injection is noted in the left eye. / The white part of your left eye looks a little red.'),
st('订正',3,'默写 conjunctiva；区分 cornea / sclera。','角膜透明覆盖眼前部；巩膜为眼球白色外层。')])];
