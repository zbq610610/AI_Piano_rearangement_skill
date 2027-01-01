// 专题正文与研读来源。网址以章节键标识，调整课程顺序不影响旧链接。
const units = [
  [
    "读谱与听觉",
    [
      "notation",
      "intervals",
      "pulse",
      "hearing",
      "reduction"
    ]
  ],
  [
    "和声与低音",
    [
      "harmony",
      "voicing",
      "continuo",
      "chromatic",
      "schema"
    ]
  ],
  [
    "线条与句法",
    [
      "counterpoint",
      "species",
      "ornaments",
      "motive",
      "cadences",
      "form",
      "returns"
    ]
  ],
  [
    "钢琴的声音",
    [
      "instrument",
      "touch"
    ]
  ],
  [
    "巴洛克与古典",
    [
      "baroque",
      "imitation",
      "dance",
      "classical",
      "variation"
    ]
  ],
  [
    "歌唱与技巧",
    [
      "romantic",
      "singing",
      "etude",
      "inner",
      "transfer"
    ]
  ],
  [
    "全曲与音响",
    [
      "cycle",
      "peak",
      "colour",
      "palette",
      "junctions",
      "exchange",
      "arrival",
      "florid",
      "closure",
      "edition",
      "pedal-time",
      "accent",
      "schubert",
      "join",
      "resonance",
      "relay",
      "hands",
      "motion-line"
    ]
  ],
  [
    "读谱与改编实例",
    [
      "schubert-return",
      "shared-key",
      "nocturne-bass",
      "nocturne-flight",
      "inside-entry",
      "bass-time",
      "peak-span"
    ]
  ],
  [
    "李斯特与钢琴改编",
    [
      "lied-register",
      "orchestra-piano",
      "liszt-motif",
      "liszt-bridge",
      "opera-returns",
      "virtuoso-hands"
    ]
  ],
  ["乐段之间的和声与声部",["frame-return","chord-attacks","relay-line","reply-register","melodic-memory","after-arrival","new-passage"]]
];
const topics = {
  notation: {
    "title": "从谱号到编辑记号，先认出写的是哪个音",
    "question": "看见一行低音谱，怎么确认实际声音、演奏的手和版本的选择？",
    "sections": [
      [
        "两行谱不等于两种固定谱号",
        "常规高音谱号第二线是 G4，低音谱号第四线是 F3。中央 C 在上方高音谱表下加一线、下方低音谱表上加一线。下行谱表换成高音谱号以后，原来的参照点立即失效。",
        "读长距离跑动先标谱号切换与八度线边界。换手和跨谱表连符杠都不会自动移调。若音区突然断开，先检查是否在同一处多移了一次八度。"
      ],
      [
        "八度编号在 C 处更新",
        "采用中央 C 为 C4 的科学音高记法，B3 上行半音到 C4。MIDI 音符编号 60 对应中央 C，升高一个八度加 12。软件显示的八度编号有时不同，核对时可用中央 C 作共同参照。",
        "检查两遍。第一遍问谱上是哪一个键，第二遍问这一句在这里能否穿过伴奏。第二个问题需要比较音色和语气。"
      ],
      [
        "贝多芬 Op.101 的低音 E",
        "贝多芬故居的展览手册提到，奏鸣曲末乐章用到当时只有新琴才有的低音 E。作曲家校样后还写信要求在低音旁加音名字母，减少读谱歧义。",
        "当音本身就是音域扩展的事件，把它移回熟悉的八度，会抹去结构意义。判断技术替代方案前先查版本。"
      ],
      [
        "装饰和踏板属于哪个年代",
        "Henle 的斯卡拉蒂版本前言谈到，颤音前的小音符可指示应从哪一个音开始。Rowland 讨论早期踏板记号时，则指出使用习惯并不总是一致。",
        "标出原始记号、编辑补入和本次演奏决定。颤音的起音、落点和踏板放开的时刻，不宜交给同一套固定播放规则。"
      ]
    ],
    "refs": [
      [
        "OpenLearn · 追踪双行钢琴谱",
        "https://www.open.edu/openlearn/mod/oucontent/view.php?id=1791&section=8.3"
      ],
      [
        "音高与八度编号",
        "https://openmusictheory.github.io/pitches.html"
      ],
      [
        "谱表与谱号",
        "https://openmusictheory.github.io/basicNotation.html"
      ],
      [
        "贝多芬故居 · 晚期奏鸣曲展览手册",
        "https://internet.beethoven.de/pdf-sonderausstellung/Beethovens-spaete-Klaviersonaten-Brief-Guide.pdf#page=1"
      ],
      [
        "Henle · 斯卡拉蒂装饰记号",
        "https://www.henle.de/media/37/9c/e6/1697725790/1220-1697725789-sync.pdf#page=2"
      ],
      [
        "Rowland · 早期踏板标记",
        "https://www.cambridge.org/core/books/abs/history-of-pianoforte-pedalling/early-pedal-markings/015600E5541E6BDF7D54CF323BCC57FF"
      ]
    ]
  },
  intervals: {
    "title": "音程、转位和真实音区",
    "question": "读对了琴键，为什么还可能写错音程、八度和和弦？",
    "sections": [
      [
        "先数音名，再数半音",
        "从 C 到 F♯ 数 C、D、E、F，是四度，六个半音使它成为增四度。C 到 G♭ 却是减五度。在十二平均律的钢琴上两者落到同一个黑键，拼写可以说明它在谱上属于哪条线。",
        "把变化音还原到字母名，再核对调号与临时记号。先猜黑键再补字母，常会把上行导向写成下行色彩。"
      ],
      [
        "转位和复音程",
        "在一个八度内把下方音移高八度，三度会成为六度，大转小、增转减，纯音程仍是纯音程。给三度再加一个八度，它就变成十度，性质不变。C3 到 E4 的大十度是 16 个半音。",
        "“高八度”可能指整条线移位、订正一个错音或在上方加倍。这三种改法对旋律和内声的距离影响不同。"
      ],
      [
        "把集合、转位和排列分开",
        "将不同音级按三度重新叠起来，找根音和性质。再用真实最低音决定转位。C、E、G 的集合中，E 在低音就是第一转位。上方两个音互换顺序，转位可以不变。",
        "若报的是降 B 大三和弦第一转位，最低音应为 D。把 A 也写进这份答案，三个判断就不能同时成立。"
      ],
      [
        "七和弦的第三转位",
        "以 G7 为例，F 在最低时是第三转位，常用数字 4/2 表示。在 C 大调的典型解决中，低音 F 向下到 E，目标就成了主和弦第一转位。",
        "如果把所有属七都强行送到原位主和弦，很容易破坏低音的旋律。先听哪一个音正在要求解决。"
      ]
    ],
    "refs": [
      [
        "音程的辨认",
        "https://musictheory.pugetsound.edu/mt21c/IntervalsIntroduction.html"
      ],
      [
        "音程与转位",
        "https://openmusictheory.github.io/intervals.html"
      ],
      [
        "三和弦与七和弦",
        "https://openmusictheory.github.io/triads.html"
      ],
      [
        "和弦标记和数字低音对照",
        "https://openmusictheory.github.io/Graphics/Handouts/LSandFBsymbols.pdf#page=1"
      ]
    ]
  },
  pulse: {
    "title": "拍子、重音和乐句边界",
    "question": "六个一样长的八分音符，为什么能听成两种完全不同的步子？",
    "sections": [
      [
        "先找脉搏，再数一拍里面有几个音",
        "3/4 的常规读法是三拍，每拍分两份。6/8 通常有两个附点四分音符大拍，每拍分三份。把六格排在纸上，一种重心在第 1、3、5 格，另一种在第 1、4 格。谱面写满相同时值，也能有截然不同的重心。",
        "低音只在 1、4 出现一次，还不足以改判拍号。要再查旋律的弱起在哪里，和声按什么间隔换，前后还有几组同样的重音。"
      ],
      [
        "符杠给谁看，连线在说什么",
        "延音线让同音跨过拍线而不再起音。圆滑线描述分句或奏法。符杠首先帮眼睛恢复拍组。三连音是在指定时值里重新划分，普通 6/8 每大拍的三个八分音符无须另标三连音。",
        "回看早期版本时，应分别抄下起音、真正持续的时长、重音。把延音线第二头重新弹响，整句切分的位置就变了。"
      ],
      [
        "切分、二对三和大拍层次",
        "切分让弱位置的声音获得相对突出，常见方式是持续穿过原本较强的位置。二对三在同一跨度里保留两种均匀划分。再拉远一些，小节也会成组，有的像起拍，有的像弱拍。",
        "一小节里最响的音可以提前，四小节里最重的小节也可以推迟。先分别找出这两个重心，再决定是否让两手一起强调。"
      ],
      [
        "旧句的落点能兼任新句的第一拍",
        "乐句叠接的一种做法，是让同一小节同时做上一句的尾和下一句的头。上声部到达，低声部却在那个位置开启下一轮。两边都能听出自己的语法，交界处无需额外塞一串音。",
        "要区分叠接和一点尾音拖过线。若后一段的真正起点仍在下一小节，前面那点余响只能说明音响重叠。"
      ]
    ],
    "refs": [
      [
        "Meter and time signatures – Open Music Theory",
        "https://openmusictheory.github.io/meter.html"
      ],
      [
        "Beams and borrowed divisions – Open Music Theory",
        "https://openmusictheory.github.io/beams.html"
      ],
      [
        "Open Music Theory · 连音、超小节与切分练习",
        "https://viva.pressbooks.pub/app/uploads/sites/12/2023/08/omt_workbook_2023_08_01-Part1.pdf#page=52"
      ],
      [
        "The Elision",
        "https://musictheory.pugetsound.edu/mt21c/Elision.html"
      ],
      [
        "Phrase",
        "https://musictheory.pugetsound.edu/mt21c/PhraseSection.html"
      ]
    ]
  },
  hearing: {
    "title": "根音、低音与真正听到的声音",
    "question": "为什么重听一遍，某几个音听准了，整道题却错了？",
    "sections": [
      [
        "先找参照，再辨相对位置",
        "视唱教材把匹配音高和建立调性感分开训练。定下一个 C 能给出音高参照，却不会自动告诉人下一枚和弦的根音。孤立三和弦缺少上下文，调性功能与音名也不能混猜。",
        "档案第 31 条保留首答。第 2 题复听时低音 A 听对了，但写了降 B 大三和弦第一转位。这两个答案无法同时成立，应先暴露冲突再决定要重听什么。"
      ],
      [
        "为什么音头很亮却认错八度",
        "频谱上显眼的峰可能来自另一个低音的分音。若把所有峰都当作独立琴键，一把低音也能被误认成几个同时按下的音。琴弦的刚度还会使高次分音略偏离基频的整数倍。",
        "听到高处一层亮光，先区分它有没有自己的起止与旋律。这个线索也有局限，同时落键或长踏板会让起止难分。"
      ],
      [
        "钢琴上的八度与编号",
        "音符编号差 12 说明琴键相隔八度。物理调律时，弦的非谐性会使调律师把部分八度调得略宽，尤其在两端。这个细微差别不能解释谱上整整相差十二个半音的错误。",
        "检测误差、音名误判和配器选择分栏记录。以频谱辅助核对的结果也不能覆盖最初的听辨判断。"
      ],
      [
        "在声音出现之前先有预期",
        "听觉训练教材建议先在心里听见一个短片段，为走向和音色作决定，再与发出的声音比较。Robb 对十九世纪钢琴音乐的研究还提醒，演奏动作、实际音响和内心补出的声音会彼此影响。",
        "这对本项目的启发是先写预期，再记录实际听到的证据。文章讨论人类演奏者的经验，不足以证明程序具备相同的听觉或动作能力。"
      ]
    ],
    "refs": [
      [
        "视唱与调性中心",
        "https://mlpp.pressbooks.pub/auralskills/chapter/chapter-1/"
      ],
      [
        "视唱练习",
        "https://mlpp.pressbooks.pub/auralskills/chapter/sight-singing-practice/"
      ],
      [
        "听觉预想与实际演奏",
        "https://uen.pressbooks.pub/auralskills/chapter/imagery-and-instrument/"
      ],
      [
        "新南威尔士大学 · 八度扩展调律",
        "https://phys.unsw.edu.au/jw/musFAQ.html"
      ],
      [
        "分音与琴弦刚度",
        "https://www.phys.unsw.edu.au/jw/harmonics.html"
      ],
      [
        "Robb · 钢琴演奏中的想象音响",
        "https://mtosmt.org/issues/mto.15.21.3/mto.15.21.3.robb.html"
      ]
    ]
  },
  reduction: {
    "title": "把谱读薄，再把声音放回去",
    "question": "为什么谱面最醒目的音，有时可以从旋律骨架里拿掉？",
    "sections": [
      [
        "先数声部，暂时忘掉手",
        "两行谱表可以容下一条低音、一条唱线和分散在两行间的内声。同一条线能换手，分解和弦也可能把几条不同的线轮流送到耳边。先沿符干、休止、连线和相邻音的距离试着读出各条线。",
        "给每条线找出上一音、下一音和本次停顿。换谱号先核实真实音高，带八度线时另记起止位置。"
      ],
      [
        "和弦音也能是装饰",
        "英国开放大学分析莫扎特 K.545 开头时指出，第 3 小节跳到高处的 C 属于和弦，也很突出。把时间拉长看，它只是围绕 G 的展开。它在音色上很重要，在更长的线条里却可以省略。",
        "要抬高一段旋律，先把能连续唱出来的线圈出。若每拍都找最高音，就可能把填充音错认成新旋律。"
      ],
      [
        "用和声节奏选观察距离",
        "缩谱先保留低音与上方骨干线。一个和声若持续一小节，可以合并其间的分解音。下一小节若换三次和声，每个变化都要重新看。邻音离开后回到原位，经过音把两端接起来。",
        "有两种读法时保留两份缩谱。逐项恢复重音、延长与装饰，比较哪一种能解释句尾的到达。"
      ],
      [
        "眼睛提前看多少",
        "视奏中的眼手距离可按时间或谱面位置计算。综述指出，它会随熟练程度、材料复杂度和任务变化。读一串熟悉的和弦与读突然变换的谱号，所需信息量并不相同。",
        "读到规则音型时提前找下一处例外。读到复杂换手时，先认下一拍要到的键位。这个应用还要通过实际视奏检验。"
      ]
    ],
    "refs": [
      [
        "OpenLearn · 莫扎特的和弦展开",
        "https://www.open.edu/openlearn/history-the-arts/music/voice-leading-analysis-music-1-the-foreground/content-section-3.4.1"
      ],
      [
        "OpenLearn · 缩减前景",
        "https://www.open.edu/openlearn/history-the-arts/music/voice-leading-analysis-music-1-the-foreground/content-section-3.5"
      ],
      [
        "视奏中的眼手距离综述",
        "https://www.mdpi.com/1995-8692/14/4/21"
      ]
    ]
  },
  harmony: {
    "title": "从调式听到低音的方向",
    "question": "知道和弦叫什么以后，还漏掉了哪些信息？",
    "sections": [
      [
        "小调里为什么同一级会有两个高度",
        "自然、和声、旋律小调给出了几种常见排列。实际读谱还要看第六、七级往哪儿走。A 小调里，G♯ 的强烈上行倾向和 G 自然音回落的语气可以在同一段并存。把上行必升、下行必还原当成硬规定，会误读和声需要的导音。",
        "遇见临时记号，先看改变的是哪一条线、前后如何连接，再判断它是调内变化、短暂主音化，还是新调的开始。"
      ],
      [
        "根音、最低音和最强的频率",
        "一个 C 大三和弦，即使 E 落到最低，根音仍是 C。把其余两个音上下换八度，最低音仍是 E 就仍为第一转位。声学上，同一琴键的高次分音可能比基频更强，所以频谱上最高的峰还需要归属到发声的琴键。",
        "这次听辨把三件事混在了一起。改成先记录听到的低音，再写音级集合，由集合与最低音反查性质和转位。听不清时保留空项。"
      ],
      [
        "属音区可以包含好几个和弦",
        "把乐句标为主功能、属前准备、属功能、解决，可以发现数次换和弦仍属于同一方向。终止四六和弦外形像主三和弦第二转位，低音却已经到了属音。上方六度向五度、四度向三度靠拢，把属功能拖长。",
        "若低音、节拍位置和后续进行都不支持终止，就要另外考虑经过、辅助或分解形成的四六和弦。只看三个音无法定性。"
      ],
      [
        "共同和弦如何换一个身份",
        "G 大调里的 G 大三和弦，可以在 D 大调的语境里重新被听成 IV。旧调的主功能变成新调的属前准备。之后要看新调是否有足够的和声与乐句支持。",
        "副属和弦可以只为一个暂时的目标增色。为了一个短暂的变化就跟着改整段调号，往往会夸大它的地位。"
      ]
    ],
    "refs": [
      [
        "Scales and scale degrees – Open Music Theory",
        "https://openmusictheory.github.io/scales.html"
      ],
      [
        "Tendency tones and functional harmonic dissonances – Open Music Theory",
        "https://openmusictheory.github.io/tendencyTonesFunctionalDissonances.html"
      ],
      [
        "Modulations with Diatonic Pivot Chords",
        "https://musictheory.pugetsound.edu/mt21c/ModulationsWithDiatonicPivotChords.html"
      ],
      [
        "Harmonic syntax - the idealized phrase – Open Music Theory",
        "https://openmusictheory.github.io/harmonicSyntax1.html"
      ],
      [
        "Harmonic Function",
        "https://musictheory.pugetsound.edu/mt21c/HarmonicFunction.html"
      ],
      [
        "Modulations with Chromatic Pivot Chords",
        "https://musictheory.pugetsound.edu/mt21c/ModulationsWithChromaticPivotChords.html"
      ],
      [
        "副属和弦的写法",
        "https://musictheory.pugetsound.edu/mt21c/WritingSecondaryDominants.html"
      ],
      [
        "Benetos 等 · 自动转谱综述，第 3 页",
        "https://webspace.eecs.qmul.ac.uk/s.e.dixon/pub/2019/BenetosDixonDuanEwert-IEEE-SPM-2019.pdf#page=3"
      ]
    ]
  },
  voicing: {
    "title": "和弦中哪几个音值得留下",
    "question": "同样四个音，怎样使听众听到有来处、有去处的声部？",
    "sections": [
      [
        "和弦标记与实际音响",
        "Cmaj7 告诉人根音、三和弦性质与七音的性质。它没有指定最高音、音域、重复音和时长。斜线记号另外指定低音，这个低音甚至可以不属于上方和弦。",
        "先圈出旋律、实际低音和延续的音，再配中间两音，能少写几次缺少作用的重复根音。"
      ],
      [
        "三音和七音如何牵住下一拍",
        "Berklee 的爵士钢琴入门把根、三、七当作一种七和弦骨架。Dm7 接 G7，F 留在原位，由三音变成七音。C 下行半音到 B，由七音变为三音。低音跳进，上方只动一个键。",
        "低音交代了根音，另一手就可以省它。若五音有升降变化，或五音本身在唱，省略它就损失了信息。"
      ],
      [
        "同一个 D 能扮演不同角色",
        "C 大三和弦上多一个 D，若 E 也在，可以分析成 add9。若 D 代替了三音，Csus2 能描述这个音集合。若还有 B 又有 E，要考虑 Cmaj9。若 D 只从两个旋律音之间短暂走过，也可以不另立和弦。",
        "流行和弦标记的 sus 并不自动具备严格对位的准备和解决。给骨干和声命名和说明一个音如何运动是两个问题。"
      ],
      [
        "分解顺序也在决定旋律",
        "阿尔贝蒂低音常按低、高、中、高循环。一个和弦里出现最频繁的是上方那个音。如果某次转位让它换到突出的高区，背景就可能冒出一条抢耳的线。",
        "单读每组的高点和低点。若高点频繁跨过旋律，考虑缩回音区、换排列，或明确写成有意的对答。"
      ]
    ],
    "refs": [
      [
        "Berklee · 爵士钢琴的基础配置",
        "https://online.berklee.edu/takenote/basic-piano-voicing-techniques/"
      ],
      [
        "三和弦与七和弦",
        "https://openmusictheory.github.io/triads.html"
      ],
      [
        "阿尔贝蒂低音与分解伴奏",
        "https://musictheory.pugetsound.edu/mt21c/ArpeggiatedAccompaniments.html"
      ],
      [
        "简单的挂留和弦",
        "https://musictheory.pugetsound.edu/mt21c/SimpleSusChords.html"
      ],
      [
        "扩展和弦的标记",
        "https://musictheory.pugetsound.edu/mt21c/JazzChordBasics.html"
      ]
    ]
  },
  continuo: {
    "title": "数字低音、通奏低音和八度法则",
    "question": "只给一条低音，能知道上面该弹什么吗？",
    "sections": [
      [
        "数字从低音往上量",
        "数字低音里的 6 指低音上方六度，常隐含三度。C 大调中低音为 E，上方三度和六度是 G 与 C。写成和弦符号就是 C/E。数字标相对音程，罗马数字标相对于调的根音和性质。",
        "C6 通常指 C 大三和弦加 A。数字低音谱中低音 C 上的 6，在 C 大调的常规实现则可得到 C、E、A。"
      ],
      [
        "同一个四六，四种位置",
        "属低音上方两音在强位向下解决，是常见的终止四六。低音级进经过中间一级，可能出现经过四六。低音不动、上方离开再回来，可能是辅助四六。一个和弦由低音分解，也能暂时让五音在最低处。",
        "先读低音的前一音与后一音，再看拍位与上方的解决。把每个主四六都理解成终止，会制造许多并不存在的句尾。"
      ],
      [
        "没有数字时怎样推断",
        "按低音级数、调性和终止位置提出几个功能候选，再用邻接的上声部筛选。通奏低音习题常让右手保持共同音，或与低音反向运动，用很少的移动说明变化。",
        "若已给定上方旋律，它会排除部分候选。低音每走一步可以换和弦，也可以继续延长原和声。"
      ],
      [
        "八度法则的范围",
        "历史教学常把上、下行音阶配成常见和声。Nicolas 讨论了这套规则的多种理解，特别提醒，音阶是展示关系的简便方式，实际低音并不因此只能级进。",
        "把八度法则作为比较方向和上下文的起点。遇到跳进、模进或明确终止时，还得回到前后声部。"
      ]
    ],
    "refs": [
      [
        "数字低音与罗马数字",
        "https://openmusictheory.github.io/RNfromFB.html"
      ],
      [
        "通奏低音写作",
        "https://openmusictheory.github.io/bassoContinuo.html"
      ],
      [
        "无数字低音的实现",
        "https://openmusictheory.github.io/unfiguredBass.html"
      ],
      [
        "Nicolas · 关于八度法则的误解",
        "https://www.mtosmt.org/issues/mto.19.25.4/mto.19.25.4.nicolas.html"
      ],
      [
        "四六和弦的类别",
        "https://musictheory.pugetsound.edu/mt21c/TypesOfSixFourChords.html"
      ],
      [
        "其他四六和弦",
        "https://musictheory.pugetsound.edu/mt21c/OtherOccurrencesofSixFourChords.html"
      ]
    ]
  },
  chromatic: {
    "title": "变化音往哪里走",
    "question": "降二级、降六级和升四级放在同一句里，怎样看清它们的任务？",
    "sections": [
      [
        "同主音借用与副属",
        "在 C 大调里，F 小三和弦可从同主音小调借来，A♭ 给下行线条添了一层色彩。D 大三和弦里的 F♯ 则可能暂时把 G 当作目标。两者都用了调外音，判断依据在前后的进行。",
        "先找半音的去处，再看调性有没有稳定转移。小调里为导向主音而升高的第七级，本就属于小调常用的资源。"
      ],
      [
        "那不勒斯六和弦中的降二级",
        "在 C 小调里，D♭ 大三和弦以 F 为低音形成常见的那不勒斯六和弦。按四部写作的常规可重复低音 F。D♭ 倾向下行，若先接终止四六，可以顺着 C 继续往 B 走。",
        "把 D♭ 单独唱到下一和声。一个和弦值不值得保留，要听它给这条线增加了怎样的期待。"
      ],
      [
        "增六度为什么向外开",
        "以 C 为主音，A♭ 在下、F♯ 在上构成增六度。两端通常反向走到八度的 G。意大利式、法国式和德国式在内部填音上各有区别。德国式直接接属三和弦可能产生平行五度，先经终止四六是常用解法之一。",
        "F♯ 和 G♭ 可用同一琴键，若要向 G 上行，用升四级更容易读懂。"
      ],
      [
        "一种例外",
        "普吉特湾大学教材还列出直达属七时的另一种写法。原来的升四级可以下降回自然四级，成为属七的七音。这时只背“两边必定打开”就会把连接改错。",
        "将前后和弦所有音对齐，特别检查有没有别的声部接管预期的解决音。"
      ]
    ],
    "refs": [
      [
        "同主音调式借用",
        "https://openmusictheory.github.io/modalMixture.html"
      ],
      [
        "副属与副导",
        "https://openmusictheory.github.io/appliedChords.html"
      ],
      [
        "那不勒斯六和弦的连接",
        "https://musictheory.pugetsound.edu/mt21c/VoiceLeadingNeapolitanChord.html"
      ],
      [
        "三类增六和弦",
        "https://musictheory.pugetsound.edu/mt21c/TypesOfAugmentedSixthChords.html"
      ],
      [
        "增六和弦的解决与例外",
        "https://musictheory.pugetsound.edu/mt21c/VoiceLeadingAugmentedSixthChords.html"
      ],
      [
        "终止四六",
        "https://musictheory.pugetsound.edu/mt21c/TheCadentialSixFourChord.html"
      ]
    ]
  },
  schema: {
    "title": "古典低音如何带着乐句往前走",
    "question": "为什么有的重复像回答，有的重复像在等待？",
    "sections": [
      [
        "和声根音和听得见的低音",
        "半音下行低音每一步只走半音，和弦根音却可以跳进。调内五度循环关注根音次序，实际低音可借转位走得很近。调内循环还要适应音阶里的减五度。",
        "分两行记根音和实际低音。若第一行变化多、第二行缺少方向，重排低音常比换一串和弦有用。"
      ],
      [
        "问句用完，怎样回答",
        "古典风格中的 Meyer 常用于开头，经过中间的活动后回到主和弦。Prinner 常充当回答，上方六、五、四、三级与下方四、三、二、一级可以组成平行十度。十度在这里描述外声关系，双手完全可以分别承担。",
        "一小节一步和一小节两步，可能分别占据完整前句和一句中的短小构件。选择伴奏要连和声节奏一起考虑。"
      ],
      [
        "下移与上移的模进",
        "Fonte 常把一个短模型下移一级，前半偏小调，后半回到大调语境。Monte 把目标逐级推高，能多走几步。每一步都要辨认短暂的属向目标关系。",
        "让第二次回答升温，可以先把即将到达的目标音抬高，保留原节奏，让听者听出相同的问题已经换了位置。"
      ],
      [
        "停在原地也有悬念",
        "Ponte 让属功能持续，延迟主调回归。低音保持，上面可以反复试探或短暂偏离。它与不断移高的模进给人不同的期待。",
        "若下一段的第一个低音很重要，可以让前段暂时拒绝到达它。若前句已经充分收束，另起一段也可以。"
      ]
    ],
    "refs": [
      [
        "半音下行低音",
        "https://musictheory.pugetsound.edu/mt21c/DescendingChromaticBassLines.html"
      ],
      [
        "调内五度循环",
        "https://musictheory.pugetsound.edu/mt21c/CircleOfFifths.html"
      ],
      [
        "古典程式的开头与回答",
        "https://openmusictheory.github.io/schemataOpensAndCloses.html"
      ],
      [
        "延续程式",
        "https://openmusictheory.github.io/schemataContinuationPatterns"
      ],
      [
        "程式索引",
        "https://openmusictheory.github.io/schemataSummary.html"
      ]
    ]
  },
  counterpoint: {
    "title": "两条线怎样保留各自的身份",
    "question": "主旋律在上面唱，下面也有音，就已经是两条独立的线了吗？",
    "sections": [
      [
        "先听两端",
        "第一类对位把两声部压到同一节奏，迫使我只看音高运动。三度、六度容许长时间并置，五度和八度更容易听成融合的整体。两线同时大跳又走到完全协和，会把听觉引向同一个落点。",
        "严格习题强调避免平行五八度。钢琴上把同一旋律加倍成八度是主动追求融合，只算一条加厚的线。要追问原计划里的第二声部去了哪里。"
      ],
      [
        "给不协和音写一段履历",
        "区分经过音、邻音与挂留，要追踪它从哪里来、相对哪一拍产生摩擦、后来去了哪里。真正的挂留先有准备，换了低音才与上方保留的音形成紧张，随后级进下行解决。",
        "低音换到 G，上方先前已有的 C 留下，再去 B，构成典型 4–3。若 C 在重拍才跳入，来路不同。不能仅凭有一个四度，就认定它是挂留。"
      ],
      [
        "把加花拿掉再查一次",
        "第四类对位里，挂留的解决音也构成骨架。两次相邻的 9–8 可能把连续八度藏在弱拍。检查只盯着重拍，会把真正推动乐句的关系漏掉。",
        "先看原有解决音如何相连，再看装饰改过的表层。这个检查针对想保持独立的线，不禁止有意的平行色彩。"
      ],
      [
        "换手、换声部、换音区",
        "一条中声部从右手拇指交给左手拇指，音区和节奏可以不变。另一种情况是同一功能还在延长，原来上方的不协和转移到较低声部，改由它完成解决。两种操作在谱面上都可能换谱表。",
        "真正需要说明的是，谁延续了音高轮廓，谁接管了解决的责任，听众靠什么辨认它。换了谱表本身不能回答这些问题。"
      ]
    ],
    "refs": [
      [
        "Composing a first-species counterpoint – Open Music Theory",
        "https://openmusictheory.github.io/firstSpecies.html"
      ],
      [
        "Introduction to strict voice-leading – Open Music Theory",
        "https://openmusictheory.github.io/speciesIntro.html"
      ],
      [
        "Tendency tones and functional harmonic dissonances – Open Music Theory",
        "https://openmusictheory.github.io/tendencyTonesFunctionalDissonances.html"
      ],
      [
        "第四类对位",
        "https://openmusictheory.github.io/fourthSpecies.html"
      ],
      [
        "挂留的准备与解决",
        "https://musictheory.pugetsound.edu/mt21c/Suspension.html"
      ]
    ]
  },
  species: {
    "title": "从一对一到连续跑动",
    "question": "快声部的每个音都要和低音协和吗？",
    "sections": [
      [
        "第一类 · 一音对一音",
        "先把时值拉平，直接观察两条旋律的方向和距离。严格习题对完全协和的连接限制更严，训练的目标是让听者能跟住两条有区别的线。",
        "如果高声和内声始终保持八度，先按一条加厚的旋律记。哪里需要真正的第二条，另找它能独立转向的位置。"
      ],
      [
        "第二类 · 两音对一音",
        "依照 Open Music Theory 的严格习题，强位协和，弱位可以协和，也可以用不协和经过音。后一种要同方向级进穿过，不能在这个不协和音上跳进、跳出或转弯。",
        "读一拍两个音的伴奏，把强位单独连成线，再看弱位如何接回去。先明确这是习题约束，分析肖邦的重拍倚音时要换语境。"
      ],
      [
        "第三类 · 四音对一音",
        "一个慢音上方有四次运动，能容纳邻接、经过、双邻音等更多路径。换音式音型 nota cambiata 里，跨两个强位的总轮廓可以只走一步，中间却容纳跳进。",
        "跑动的净方向与每个小音的方向可以不同。先看这一组从哪儿来、往哪儿去，再看内部绕路有没有说服力。"
      ],
      [
        "第四类 · 从跨拍连接中产生不协和",
        "协和音先被准备，下一强位因另一个声部移动而产生摩擦，再于弱位解决。后续挂留可以借前一次解决继续准备。每一环能否成立，得沿两个声部一起看。",
        "遇到左手先出、右手后出的错拍，先检查有没有准备和解决。纯节奏切分、挂留链、两人轮流说话，谱面上的起音位置可以非常相似。"
      ]
    ],
    "refs": [
      [
        "第一类对位",
        "https://openmusictheory.github.io/firstSpecies.html"
      ],
      [
        "第二类对位",
        "https://openmusictheory.github.io/secondSpecies.html"
      ],
      [
        "第三类对位与换音式音型",
        "https://openmusictheory.github.io/thirdSpecies.html"
      ],
      [
        "第四类对位",
        "https://openmusictheory.github.io/fourthSpecies.html"
      ],
      [
        "普吉特湾大学 · 分类对位",
        "https://musictheory.pugetsound.edu/mt21c/SpeciesCounterpoint.html"
      ]
    ]
  },
  ornaments: {
    "title": "加花之前，先看进来的音和出去的音",
    "question": "同样四个快音，为什么有时像歌唱，有时像在打断人？",
    "sections": [
      [
        "经过与邻接",
        "经过音沿同一方向级进，连接两端。邻音离开后折回。两者都能落在有重音的位置。连续经过音还能把相距较远的和弦音接起来。",
        "先圈两端。若去掉装饰后落点与上一句脱节，先解决那两个音怎样接。"
      ],
      [
        "倚音与逸音",
        "按教材的非和弦音分类，倚音常跳进、级进离开，容易带重音，解决也可以向上。逸音常级进进入，再反向跳开。这里讨论音的功能，小音符记谱和历史奏法是另一个问题。",
        "需要强调迟迟没有落定的那个字，让张力留在拍上可能更好。需要轻快离开时，再试相反的进入方式。"
      ],
      [
        "先现与挂留",
        "先现音提前碰到下一个和声的成员。挂留把旧和声里的协和音留到新和声，形成不协和后再解决。一个让未来先露面，一个使过去多停片刻。",
        "接两个段落时，内声可以提前碰到新段的音，也可以把旧段的音带过交界。前者带动，后者推迟。两边都加满跑动时，这种时间差容易被淹没。"
      ],
      [
        "持续音与背景和声",
        "一个持续音可能先属于和弦，中间与别的和声碰撞，最后又重新融入。若每一拍都强求它是当前和弦的根音，反倒解释不了上面的运动。",
        "钢琴上的长持续音要决定由谁维持。按住、重复、换八度接力与踏板留下的余响，都会改变下一次起音的分量。"
      ]
    ],
    "refs": [
      [
        "非和弦音的进入与离开",
        "https://musictheory.pugetsound.edu/mt21c/NonChordTonesIntroduction.html"
      ],
      [
        "经过音与半音经过",
        "https://musictheory.pugetsound.edu/mt21c/PassingTones.html"
      ],
      [
        "倚音的解决方向",
        "https://musictheory.pugetsound.edu/mt21c/Appoggiatura.html"
      ],
      [
        "装饰音的功能",
        "https://openmusictheory.github.io/embellishingTones.html"
      ]
    ]
  },
  motive: {
    "title": "从一个动机长出连接段",
    "question": "听众记住的是哪一部分？它缩到多短还认得出来？",
    "sections": [
      [
        "边界也会重叠",
        "普吉特湾大学教材把巴赫第一首创意曲开头的七音复合动机分成两个共享一个音的四音片段。前后半都能独立发展，不同分法会把注意力引向不同的对应。",
        "判断边界要读下文。哪一小段后来能独立出现、换声部、撑到终止，往往比第一眼看到的符杠更有说服力。"
      ],
      [
        "保留方向还是保留间距",
        "移调能保留轮廓。严格倒影让音程等距反向，调内倒影则允许大小音程适应音阶。也可保留原节奏，只扩张一次跳进。",
        "若最特殊的是上行跳进，倒影可能降低辨识度。若节奏才是记忆点，改变音高未必妨碍识别。"
      ],
      [
        "缩时值与截片段",
        "增值与减值改变时值比例，例如所有时值加倍或减半。截短则删去材料的一部分。两拍动机变成一拍，可能所有音都还在，也可能只剩前半。",
        "用前者可以加快活动，用后者可以放弃细节、留下轮廓。过渡不必都写成越来越密的全套动机。"
      ],
      [
        "动机可以换乐器",
        "教材拆解贝多芬第一交响曲第一乐章主部时，从四小节追出几个不同的动机，后面的模进分别取用它们。缩到钢琴上，动机和承担它的乐器可以分开考虑。",
        "主旋律换气时，先找前一句能独立的小片段交给中声部，再决定它要完整回答、反向回答还是只留节奏。"
      ]
    ],
    "refs": [
      [
        "动机与贝多芬第一交响曲",
        "https://musictheory.pugetsound.edu/mt21c/MotiveSection.html"
      ],
      [
        "巴赫创意曲中的动机片段",
        "https://musictheory.pugetsound.edu/mt21c/FragmentSection.html"
      ],
      [
        "旋律的倒影、增值和减值",
        "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html"
      ]
    ]
  },
  cadences: {
    "title": "同一组和弦，哪里才是句尾",
    "question": "为什么写了属到主，音乐还像在半路？",
    "sections": [
      [
        "先确认这里真的在结束",
        "经典调性句法中，V 到 I 可以完成正格终止，也可以只延长主功能。要看低音是否到达稳定位置、旋律是否收束，随后是换气还是把前面继续下去。",
        "划分乐句时先听停顿，再看和弦如何支持或抵触它。把每次 V 到 I 都画成段落线，会把长句切碎。"
      ],
      [
        "完全与不完全",
        "完全正格终止要求原位属到原位主，最终最高声部落在主音。最高音停在三音，或和弦转位，可能形成不完全正格终止。仍要有句尾功能。",
        "把最后一个和弦从旋律下方改成上方再加三度，会改变最容易跟随的高声。装饰性高点要与收尾声部分开判断。"
      ],
      [
        "半终止与阻碍进行",
        "半终止让一句停在属和弦。阻碍进行先让人期待主和弦，随后给出别的和声，常见去向是大调的 vi。在一些分析传统中，后者更像延迟真正终止的事件。",
        "想多说一句，可以让前句停在问题上，也可以先做足回答的准备，最后一步转向。两者需要的下一句起势不同。"
      ],
      [
        "一次听两种尺度",
        "平行乐段前句常给较弱的停顿，后句以相似开头换来更强的收束。段落内部也可能完成一次很明确的终止，外面又接一段确认材料。",
        "先问最响的一拍是不是句尾。如果它承担新句的第一拍，让低音和内声继续说下去，比同时全面终止更合适。"
      ]
    ],
    "refs": [
      [
        "几种基本终止",
        "https://musictheory.pugetsound.edu/mt21c/cadences.html"
      ],
      [
        "完全与不完全正格终止",
        "https://musictheory.pugetsound.edu/mt21c/PerfectAuthenticCadence.html"
      ],
      [
        "前句与后句",
        "https://musictheory.pugetsound.edu/mt21c/PeriodForm.html"
      ]
    ]
  },
  form: {
    "title": "乐句、段落和整曲的三种尺度",
    "question": "第二次回到开头时，哪些东西可以变，哪些东西承担辨认作用？",
    "sections": [
      [
        "问答和继续",
        "平行乐段里，前后两句从相似材料出发，第一次的停顿较弱，第二次回答得更确定。乐句型主题则可先陈述、重复一个短意，再逐渐缩短材料并推进到终止。前后都是八小节，内部的期待却不同。",
        "把一段机械重复两次，单靠第二遍更响，通常还无法交代为何要再来一次。先找第一次还没说完的地方。"
      ],
      [
        "两层回归",
        "二段体里，第二部分中重新带回开头的材料，属于再现性二段体的典型线索。平衡二段体关注另一个位置，第一部分离开本调时的结尾，是否在第二部分末尾被移回本调重现。",
        "前一种看句首材料，后一种看句尾材料。还要另外判断第一部分收在主和弦上，还是开放地离开。一个标签不足以讲清三个维度。"
      ],
      [
        "过渡可以从熟悉的东西里面长出来",
        "奏鸣曲式的连接部可以带来新材料，也可以让已有主题逐渐失去原来的稳定。把一段特征鲜明的话缩成小块，保留节奏或轮廓，再让它变成较一般的音阶运动，和声开始朝另一个目标移动。",
        "要辨认连接部，常常得听到中途才明白，再往前追寻它从哪句起步。把所有加速都当过渡，会漏掉单纯在原地加花的情况。"
      ],
      [
        "抵达以后的工作",
        "陈述让人认得主题。过渡把听者带向别处。展开让已有材料在新的和声、节奏关系中产生张力。结束性材料确认已经抵达的位置。一个强和弦只能完成其中很小的一部分。",
        "旧稿高潮刚到就走。先核对那一拍是旋律最高点、和声目标还是新乐句的第一拍。如果是新句刚刚开始，应给它足够时间完成回应。"
      ]
    ],
    "refs": [
      [
        "Hybrid themes – Open Music Theory",
        "https://openmusictheory.github.io/hybridThemes.html"
      ],
      [
        "Sonata form – thematic modules – Open Music Theory",
        "https://openmusictheory.github.io/sonataThematicModules.html"
      ],
      [
        "Rounded Binary",
        "https://musictheory.pugetsound.edu/mt21c/RoundedBinary.html"
      ],
      [
        "Balanced Binary",
        "https://musictheory.pugetsound.edu/mt21c/BalancedBinary.html"
      ],
      [
        "Sectional versus Continuous",
        "https://musictheory.pugetsound.edu/mt21c/SectionalVersusContinuous.html"
      ],
      [
        "The Four Structural Functions in Music",
        "https://musictheory.pugetsound.edu/mt21c/FourStructuralFunctions.html"
      ],
      [
        "双乐段",
        "https://musictheory.pugetsound.edu/mt21c/DoublePeriodForm.html"
      ],
      [
        "古典终止",
        "https://openmusictheory.github.io/cadenceTypes"
      ]
    ]
  },
  returns: {
    "title": "怎样让听过的主题重新出现",
    "question": "第二次听见同一段，前面的经历改变了什么？",
    "sections": [
      [
        "三段体和回旋曲",
        "三段体先辨认中段与外段的对比，再听回来的外段怎样收尾。回旋曲让同一个叠部多次与插部交替。还应看调性、终止和各段是否能独立站住。",
        "若熟悉的旋律只回来两拍，可能只是回忆。把短引述和完整回归分开。"
      ],
      [
        "贝多芬 · 《悲怆》末乐章",
        "叠部建立 C 小调，第一插部去了关系大调降 E。靠后一次缩短叠部，接回熟悉的插部材料时，已经换到同主音的 C 大调。",
        "缩短前段能改变下一次到达的速度，调性变化则会改变熟悉材料的色彩。两种变化可以分开考察。"
      ],
      [
        "奏鸣曲里的回归准备",
        "展开部可以先把材料切短、模进和转调，再回到主调的属功能上等待。那时可以预示主部动机。等待与移动是两种不同的准备。",
        "先找哪一拍起和声不再远行。若表面还在急跑，听者可能同时感到“要回来了”和“还没回来”。"
      ],
      [
        "再现部为何重写连接",
        "呈示部常需要离开主调，再现部却可能要把原来在别处结束的材料带回主调。重写可集中在连接段，之后重新与呈示部对应。",
        "标出重新对应的那一点，反查前面哪些改变有必要。移到钢琴改编中，低音、音区或句长一变，旧入口都要重新核对。"
      ]
    ],
    "refs": [
      [
        "回旋曲与《悲怆》末乐章",
        "https://musictheory.pugetsound.edu/mt21c/RondoForm.html"
      ],
      [
        "奏鸣曲展开部",
        "https://openmusictheory.github.io/sonataDevelopment.html"
      ],
      [
        "再现部与重新对应的位置",
        "https://openmusictheory.github.io/sonataRecap.html"
      ],
      [
        "奏鸣回旋曲",
        "https://openmusictheory.github.io/sonataRondo.html"
      ]
    ]
  },
  instrument: {
    "title": "从弦槌到踏板，钢琴能把音留多久",
    "question": "同一个长音，在大键琴、早期钢琴和现代三角琴上，为什么不能照搬同一种写法？",
    "sections": [
      [
        "发声和停止是两个动作",
        "大键琴主要靠拨弦，钢琴由弦槌敲击。克里斯托福里的擒纵装置让弦槌击弦后离开，不堵住弦的振动。放开琴键后，制音器通常重新落下。最高音区的一些弦本来就没有制音器。",
        "写长音先想它还剩多少声音。延长按键只能让琴弦继续衰减。旋律长音处想渐强，可以让另一条线接上，或让周围织体改变，不能靠把一个已经敲下的琴键继续压深。"
      ],
      [
        "声音从哪里来",
        "在孤立钢琴音的实验中，演奏者可以听出一部分不同触键方式。拿掉手指接触键面发出的声音后，有一项辨别效果消失。机械声、弦振动、琴槌速度和人的触感需要分别看待。",
        "用电脑试写时，力度、音长、同一和弦里的相对起音可以分别调整。合成器没有模拟的接触声和琴键阻力，不能算已经用耳朵和手指验证过。"
      ],
      [
        "三块踏板的分工",
        "现代三角琴右踏板抬起制音器，既延长已弹的音，也允许其他弦共振。中间的选择延音踏板可以保留踩下时已抬起的制音器。左踏板使击弦机构侧移，改变击弦位置和音色。立式琴的中踏板功能随琴型变化。",
        "如果长低音上方要有极干净的跳音，可以先查指头能否留住低音，再考虑选择延音。若作品依赖此踏板，应说明没有这一机构时如何取舍。"
      ],
      [
        "踏板的放开同样有句法",
        "《肖邦评论》关于踏板的文章把有踏板与无踏板视作一组色彩对照。《船歌》Op.60 开头相距很远的高低音由踏板接在一起，放开之后，声音的组成会发生变化。",
        "谱上先圈必须混响、必须清空和可以让演奏者决定的地方。遇现代长琴，低音共鸣还在时就换入半音密集内声，尤其要查旧和声是否挡住新音。"
      ]
    ],
    "refs": [
      [
        "大都会艺术博物馆 · 克里斯托福里的钢琴",
        "https://www.metmuseum.org/essays/the-piano-the-pianofortes-of-bartolomeo-cristofori-1655-1731"
      ],
      [
        "大都会艺术博物馆 · 维也纳钢琴",
        "https://www.metmuseum.org/essays/the-piano-viennese-instruments"
      ],
      [
        "Perception of touch quality in piano tones.",
        "https://pubmed.ncbi.nlm.nih.gov/25373983/"
      ],
      [
        "Yamaha · 钢琴的发声结构",
        "https://hub.yamaha.com/pianos/p-acoustic/how-does-a-piano-work/"
      ],
      [
        "Yamaha · 三角琴踏板",
        "https://faq.yamaha.com/in/s/article/000001467"
      ],
      [
        "Yamaha · 立式琴踏板",
        "https://faq.yamaha.com/usa/s/article/000001613"
      ],
      [
        "Henle · 弱音踏板与历史记号",
        "https://blog.henle.de/en/2013/06/24/una-corda-%E2%80%93-con-sord-%E2%80%93-mit-verschiebung-how-do-i-%E2%80%98mute%E2%80%99-my-piano/"
      ],
      [
        "The Chopin Review · 肖邦时代与现代琴上的踏板",
        "https://www.czasopisma.nifc.pl/index.php/cr/article/download/119/109/110#page=3"
      ]
    ]
  },
  touch: {
    "title": "连奏、断奏和手型的实际边界",
    "question": "力度记号相同，为什么内声有时浮出来，有时被上方完全盖住？",
    "sections": [
      [
        "先听各层的相对响度",
        "Goebl 和 Parncutt 的几项实验把力度和起音先后分开操纵。响度判断主要受相对强度影响。声部等响或目标音很弱时，起音先后才更值得留意。有些弱音提前起奏能缓解其他音造成的掩蔽，但效果随条件变化。",
        "先让伴奏退开，再查重音、音区和连奏。强音稍早响起，也可能与弦槌速度有关。不能据此在回放中给整条旋律统一提前，否则会改变和弦的整齐度和原来的切分。"
      ],
      [
        "连奏牵涉两次起音和一次放键",
        "相邻两音能略有重叠，也可能在机械上已经断开而听来仍连着。Repp 把听者调节重叠时间的任务和钢琴家的实际演奏分开看。两项任务中，高音区和较协和的相邻音往往对应更长的重叠。慢速也使演奏中的重叠变长，但试听任务采用的速度范围较小，没有观察到同样的速度效应。",
        "乐谱里同为连奏，低音区连续半音与高音区稀薄长线的处理不宜完全相同。跳音也要听两个起音之间真正留下的空隙，踏板可能把这段空隙填满。"
      ],
      [
        "同一个十度，三个难度",
        "低音后再弹十度上方的旋律、滚奏一枚十度、同时按下十度并维持中间两个音，动作完全不同。最外侧两键的距离只描述了一项约束，黑白键深度、内指位置、重复速度、前一拍和下一拍都要看。",
        "谱面保留有音乐价值的十度。必要时给出分手、短滚奏或重排内音的备选，同时标清哪一边必须对拍。能勉强碰到一次不代表能反复控制它的音色。"
      ],
      [
        "指法是为后一个落点准备的",
        "在常用音阶里，把三指组和四指组分开看，找出拇指换位和第四指位置。换到乐曲里的片段，还必须查上下文、黑键和同时要保持的内声。",
        "教材针对某组音阶的指法建议不能推广成全曲禁令。需要一只手同时保持和弦并跑动时，应先圈出被占住的手指，才知道还剩多少自由。"
      ]
    ],
    "refs": [
      [
        "Acoustics, perception, and production of legato articulation on a computer-controlled grand piano.",
        "https://pubmed.ncbi.nlm.nih.gov/9301065/"
      ],
      [
        "Legato, staccato, and repeated tones in expressive piano performance",
        "https://www.speech.kth.se/qpsr/2000/2000_41_1_061-072.pdf#page=3"
      ],
      [
        "Melody lead in piano performance: expressive device or artifact?",
        "https://pubmed.ncbi.nlm.nih.gov/11508980/"
      ],
      [
        "Goebl 与 Parncutt · 和弦中的响度与起音",
        "https://www.epos.uni-osnabrueck.de/books/k/klww003/pdfs/201_Goebl_Proc.pdf#page=1"
      ],
      [
        "Writing for the Piano · 触键、手型与音区",
        "https://ymmd.org.uk/wp-content/uploads/2019/09/Writing-for-the-Piano.pdf#page=1"
      ],
      [
        "Stanford Report · 手跨度与键盘",
        "https://news.stanford.edu/stories/2026/07/piano-keyboard-design-standard-narrow-women-research"
      ],
      [
        "Piano Inspires · 音阶指法",
        "https://kids.pianoinspires.com/a-closer-look-at-scale-fingerings/"
      ],
      [
        "Piano Inspires · 中级技巧要点",
        "https://pianoinspires.com/wp-content/uploads/2022/08/IntermediateTechnique.pdf#page=1"
      ]
    ]
  },
  baroque: {
    "title": "巴赫与斯卡拉蒂，谁在回答谁",
    "question": "两只手不停地弹，怎样区分模仿、加花和为了音区而跨手？",
    "sections": [
      [
        "巴赫 · 二部创意曲",
        "荷兰巴赫协会介绍早期教学稿时，提到《创意曲》曾按材料特征分组。第 1、4、7 首都从音阶性的材料出发。把一个普通的短意送进另一条线，原来的声部就要改成能与它同时成立的回答。",
        "读模仿段时，先把第一次陈述的边界圈出来。看第二次进入时，第一声部是继续、停住还是换了节奏。把同一个和弦上下铺开，并不会自动产生模仿。"
      ],
      [
        "巴赫 · 平均律第一卷前两首",
        "C 大调前奏曲以分解和弦保持流动。紧接的 C 小调前奏曲也有反复的分解型，但重心位置会露出尖锐的摩擦，细部并未完全重复。C 小调赋格里，一个短小的主题开端又能在不同位置被认出。",
        "同一种手部运动可以让听众注意不同的东西。先读每组凸起的音，再把中间经过的音补回去，判断究竟是和声、重音还是一个短动机维持了连续。"
      ],
      [
        "斯卡拉蒂 · K.29 与 K.113",
        "K.29 的跨手在某些版本中被简化。K.113 从短促的号角感转进持续运动，跨手和和声转折增加了音区上的来回。演奏动作和最终的声部安排，可以分别分析。",
        "将一次跨手在脑中改成就近分手。若远近音区的问答依然完整，跨手可能主要服务于指法或表演。若重分手打断了一侧持续的节奏，原手法就有了实际的结构理由。"
      ]
    ],
    "refs": [
      [
        "荷兰巴赫协会 · 15 首创意曲",
        "https://www.bachvereniging.nl/en/bwv/bwv-772-786"
      ],
      [
        "荷兰巴赫协会 · BWV 846",
        "https://www.bachvereniging.nl/en/bwv/bwv-846"
      ],
      [
        "荷兰巴赫协会 · BWV 847",
        "https://www.bachvereniging.nl/en/bwv/bwv-847"
      ],
      [
        "Hyperion · 斯卡拉蒂 K.29",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W15319_GBSAM1401437"
      ],
      [
        "Hyperion · 斯卡拉蒂 K.113",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W14666_GBSAM0930231"
      ]
    ]
  },
  imitation: {
    "title": "从二声部创意曲读到赋格",
    "question": "让两只手都忙起来，和让两条线互相回答，差别在哪里？",
    "sections": [
      [
        "巴赫 · C 大调创意曲 BWV 772",
        "按 PTNA 的小节分析，第 2 小节可听见上移五度的材料。第 3 小节起，开头动机以倒影做模进。到第 15 小节起，原形与倒影在两声部交替模仿。",
        "移调保留方向，倒影改变方向，逆行才把先后倒过来。标出一条内声每次出现改变的维度，能看出它经历了什么。"
      ],
      [
        "赋格里的回答",
        "主题被另一声部接过时，可以严格移调，也可以为适应主属关系调整部分音程。插部常用片段和模进继续发展，并不要求完整主题一直在场。",
        "要接主歌与副歌，可以把前一句中特征鲜明的片段留给内声。完整歌词旋律暂退，原材料仍在场。"
      ],
      [
        "《平均律》第一卷第 20 首",
        "紧接模仿让前一个主题还没讲完，下一个就开始说。A 小调赋格里，主题有时两三个挨着进入。不增加总声部数量，也可以增加重叠时间。",
        "先让听众听清一次完整的开头，再把回答提前。查双线重音、音域和不协和怎样相遇。"
      ],
      [
        "有意停一下",
        "这首赋格结尾附近，交织的进行被大和弦打断。前面密集的进入已建立持续推进的预期，停顿才有分量。",
        "旧稿里有时一刀切断了背景。真正要判断的是停前已建立什么规律，停后要腾出什么空间。"
      ]
    ],
    "refs": [
      [
        "PTNA · 巴赫 BWV 772",
        "https://enc.piano.or.jp/en/musics/22484"
      ],
      [
        "赋格分析与答题",
        "https://musictheory.pugetsound.edu/mt21c/FugueAnalysis.html"
      ],
      [
        "荷兰巴赫协会 · BWV 865",
        "https://www.bachvereniging.nl/en/bwv/bwv-865"
      ]
    ]
  },
  dance: {
    "title": "同样是三拍子，舞步为什么不同",
    "question": "一强两弱能解释多少舞曲？",
    "sections": [
      [
        "巴赫组曲的顺序",
        "《英国组曲》由前奏曲开启。阿勒曼德、库朗特、萨拉班德和吉格构成核心，最后两者之间还可插入其他舞曲。第一组曲中，第二首库朗特还衍生出两个装饰变奏。",
        "对比有时来自换舞步，有时来自给旧舞步换装饰。把脉搏、织体和段落位置分开记录。"
      ],
      [
        "《法国组曲》第 3 与第 5 首",
        "第 3 首阿勒曼德可以听成二重唱，也能听出主次，起始动机在不同声部模仿、翻转。第 5 首萨拉班德突出装饰性的高声歌唱。演奏者 Corti 提到不同手稿里的装饰版本，他把更繁复的留在返回时。",
        "反复时即使低音不变，第二次歌唱也有理由多说一点。这是演奏选择，不能据此断言所有反复都应加花。"
      ],
      [
        "玛祖卡内部的几种重心",
        "肖邦国家版演奏评注区分三种舞蹈原型。mazur 常有不规则、偏向第二或第三拍的重音。kujawiak 的重心更柔和。oberek 有快速回旋的性格，重音也较有规律。",
        "遇到三拍子的左手，先区分低音在维持步伐，还是要把身体带向下一拍。机械重击每小节的第二拍，也会把重音写平。"
      ],
      [
        "拍点之后的放松",
        "肖邦比赛的教学文章引用 Mikuli 的回忆，强调主要节奏点及其后的释放。重音不仅关乎这一拍多强，也关乎后面留多少时间和声音。",
        "要写得轻快，先查强音之后的放键、低音长度和踏板。所有音一起缩短，会把歌唱也切碎。"
      ]
    ],
    "refs": [
      [
        "英国组曲第 1 首",
        "https://www.bachvereniging.nl/en/bwv/bwv-806"
      ],
      [
        "法国组曲第 3 首",
        "https://www.bachvereniging.nl/en/bwv/bwv-814"
      ],
      [
        "法国组曲第 5 首",
        "https://www.bachvereniging.nl/en/bwv/bwv-816"
      ],
      [
        "肖邦国家版 · 玛祖卡演奏评注",
        "https://serwer1374796.home.pl/wp-content/uploads/2013/05/mazurkas_B_commentaries.pdf#page=1"
      ],
      [
        "肖邦比赛 · 舞曲的速度与重音",
        "https://www.chopincompetition.pl/en/newsroom/how-did-chopin-play-vol-9?id=106&type=news"
      ]
    ]
  },
  classical: {
    "title": "海顿、莫扎特与贝多芬的句尾",
    "question": "同一主题为什么有时转过弯继续走，有时突然停下来才有意思？",
    "sections": [
      [
        "海顿 · C 大调奏鸣曲 Hob.XVI:50",
        "第一乐章的短促主题一开始和声很薄，紧接着加上滚动的和弦，再露出二声部的关系。后来同一材料到了低音，还能承担副部的工作。末乐章的诙谐感则和不对称的五加二小节、突停有关。",
        "同一首里既有逐渐长出来的过渡，也有故意绊一下的停顿。要判断突停是否成立，重要的是读者在停顿前有没有形成一个足够明确的预期。"
      ],
      [
        "莫扎特 · K.330 第二乐章第 1–8 小节",
        "开头反复音构成弱起，对比材料上行，到第 4 小节半终止。后半句没有重新完整说一遍开头，材料变短，表面运动加快。到第 6 小节中段，原来容易辨认的特征逐渐化成一般的音阶型，向属调的终止推进。",
        "这是前句接继续句的混合主题。决定音阶出现的时间，要看作者何时愿意让主题的个性暂时退后，让终止占上风。"
      ],
      [
        "贝多芬 · 《暴风雨》第一乐章",
        "Caplin 和 Schmalfeldt 对开头究竟应当怎样听有不同解释。后面第 41 小节的半终止之后，属持续音还在延续。伴奏没有立即换掉，段落职责却可能已经变了。",
        "若一开始听成引子，后面何处才是稳定起点？若一开始就是主题，哪里开始具有过渡的推动力？可对照末章《四处接缝的细读》，看两位作者如何判断具体小节。"
      ],
      [
        "贝多芬 · 《黎明》引子到回旋曲",
        "引子的末尾突出 G。下一段先有很低的 C，主题的高音 G 再出现时，像从低音的共鸣里浮出来。谱面的延音踏板还跨过和声乃至大小调色彩的变化。",
        "一枚音可以先作旧句重心，继而成为新和声里的五度。同音连接也能制造空间扩张。现代琴上究竟留多少余响，需要在实际乐器和房间里另听。"
      ]
    ],
    "refs": [
      [
        "Hyperion · 海顿 Hob.XVI:50",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W9646_67554"
      ],
      [
        "Open Music Theory · 混合主题与莫扎特 K.330",
        "https://openmusictheory.github.io/hybridThemes.html"
      ],
      [
        "Caplin · 《暴风雨》呈示部分析",
        "https://mtosmt.org/classic/mto.10.16.2/mto.10.16.2.caplin.php"
      ],
      [
        "Schmalfeldt · 对《暴风雨》分析的回应",
        "https://mtosmt.org/classic/mto.10.16.2/mto.10.16.2.schmalfeldt3.php"
      ],
      [
        "Hyperion · 贝多芬《黎明》引子与回旋曲",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W12925_120527"
      ]
    ]
  },
  variation: {
    "title": "变奏曲把什么留到最后",
    "question": "同样材料反复几十次，靠什么组织一次长距离起落？",
    "sections": [
      [
        "巴赫 · 《哥德堡变奏曲》BWV 988",
        "贯穿变化的是低音和和声框架。从第 3 至 27 变奏，每隔三首出现一次卡农，模仿音程从同度逐级扩大到九度。第 16 首以法国序曲姿态开启后半。到第 30 首，本可预期的卡农被集腋曲取代。",
        "一层规律供人追踪，另一层负责大段落。最后打破规律才像一件事。每四小节机械换型并不保证有发展。"
      ],
      [
        "贝多芬 · C 小调三十二变奏曲 WoO 80",
        "前 3 个变奏把轻巧的十六分音符断奏先交给右手，再给左手，然后两手同时使用。许多变奏保留和声多于旋律。第 12 至 16 变奏在大调集中形成对比。",
        "相邻几次处理能否形成一个方向？即使技术相同，由谁演奏、谁与谁同时出现，都会改变听觉重心。"
      ],
      [
        "勃拉姆斯 · 《亨德尔主题变奏与赋格》Op.24",
        "二十五个变奏里有些前后成对，后一个继续发展前一个的特质。最后三个变奏连起来把听者送入赋格，赋格主题又取自最初材料。终局换了一套组织方式，来源仍能听出。",
        "把高潮写长，先区别到达前的累积、到达后材料怎样继续、最后怎样收束。把最强和弦复制四遍，第二件事仍没有发生。"
      ],
      [
        "回落也要有来处",
        "《哥德堡》在第 15、21、25 变奏转向小调。它们与周围段落的速度、性格和线条共同形成对比。小调不等于弱奏，回落也不必抽掉低音。",
        "旧稿的高潮只有末尾两小节。固定小节数无法解决这个问题。先问强段内部有没有新的回答，弱段又带回什么线索。"
      ]
    ],
    "refs": [
      [
        "荷兰巴赫协会 · BWV 988",
        "https://www.bachvereniging.nl/en/bwv/bwv-988"
      ],
      [
        "贝多芬 WoO 80",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W14424_GBAJY2034601"
      ],
      [
        "勃拉姆斯 Op.24",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W242_915503"
      ]
    ]
  },
  romantic: {
    "title": "舒伯特与肖邦，长线条上的细小变化",
    "question": "右手加了一串音，究竟是唱得更细，还是把整段推向下一个高点？",
    "sections": [
      [
        "舒伯特 · 降 G 大调即兴曲 D.899 第三首",
        "最容易看见的是密集的中层音群，最需要听见的是横跨许多小拍的长旋律。进入对比段时，左手的紧迫感、调性色彩和动态都可以变，中层运动仍在。第 53 小节左手低音区还有颤音。",
        "这提供了一种保持连贯的办法。让新层先出现，旧层多留一段时间。若反过来在强拍上把旧层全部剪掉，听者可能先听见断裂，随后才听到变强。"
      ],
      [
        "读版本也要看调号与拍号",
        "Henle 提到一些版本移到 G 大调以方便演奏。PTNA 还讨论了初版拍号的改变。即使旋律的相对音程保存，黑白键位置和演奏者怎样组织大拍仍可能变化。",
        "做版本比较应记录采用哪一版，参考的是实际音高、指法布局还是分句。不能从一个移调版本推断所有版本的手感。"
      ],
      [
        "肖邦 · 降 D 大调夜曲 Op.27 No.2",
        "Hyperion 的导读区分两种交替的材料。一种像咏叹调，装饰让反复歌唱的语气更细。另一种的装饰在发展中承担方向，把音乐推向张力集中的位置。",
        "听一遍简化版会损失什么？若损失的是收尾前的迟疑，属于局部表情。若整段提前松了气，那串音也许还在延迟到达，不能随意砍短。"
      ],
      [
        "肖邦 · 《摇篮曲》Op.57 的颤音",
        "Henle 讨论第 43 小节临时记号到底指向哪个邻音。查学生用谱中的标记后，原来似乎毫无疑问的读法也需要重新考虑。文章下的讨论还提醒，学生用谱的铅笔标记未必出自作曲家本人。",
        "抄颤音前先确定主音、邻音、调号、临时记号和收尾。版本材料允许多解时，标明采用哪种解释。把所有颤音按固定半音距离播放，可能直接改变和声。"
      ]
    ],
    "refs": [
      [
        "Henle · 舒伯特 D.899 第三首",
        "https://www.henle.de/en/Impromptu-G-flat-major-op.-90-no.-3-D-899/HN-488"
      ],
      [
        "PTNA · 织体与段落分析（英译）",
        "https://enc.piano.or.jp/en/musics/21487"
      ],
      [
        "Hyperion · 肖邦 Op.27 No.2",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W3370_GBAJY0870607"
      ],
      [
        "Henle · 肖邦《摇篮曲》的装饰音勘误",
        "https://www.henle.de/blog/en/2015/04/27/about-the-difficulties-of-notating-ornamentation-%E2%80%93-the-riddle-of-a-neighbouring-trill-tone-in-chopin%E2%80%99s-berceuse/"
      ]
    ]
  },
  singing: {
    "title": "肖邦的歌唱性与时间弹性",
    "question": "怎样既留住脉搏，又让旋律像有人在呼吸？",
    "sections": [
      [
        "装饰改变一句话的读法",
        "Op.9 第 1 首夜曲提供了装饰性歌唱的例子。先只记长音和去向。恢复短音群时，问它们在长音之前推迟到达，还是在长音之后补出尾韵。",
        "若每个装饰音都弹得与骨干音一样重，原本要延伸的长音反而最先消失。"
      ],
      [
        "相对自由的分层",
        "肖邦比赛官网汇集的材料中，有一种解释让伴奏稳定，旋律在它上面伸缩。可以观察两声部怎样暂时错开又相遇。若旋律在左手，角色也要跟着换。",
        "先找下一次两边都要落定的目标，再回看前面允许多大的迟疑。没有必要每小节都以相同方式拖后又追回。"
      ],
      [
        "整句也能移动",
        "同一篇文章也记录演奏者对主题速度伸缩的回忆。和声转折、句法和音型都会影响整个脉搏。两手共同放宽，与一手在稳定节拍上游移，效果不同。",
        "核对节奏时先写原有时值，再区分局部提前、分句呼吸和整体变速。演奏自由不能解释记谱错误。"
      ],
      [
        "Op.48 第 1 首回归时",
        "这首 C 小调夜曲先建立歌唱的外段，中段出现庄严的和弦性展开。开头材料回归时标出 doppio movimento，听者重新认出旋律，下面的运动却已经改变。",
        "高潮可以从正在回归的主题内部生长。先前积累的重量不必在主题重新进入时归零。"
      ]
    ],
    "refs": [
      [
        "Hyperion · 肖邦夜曲的装饰与结构",
        "https://www.hyperion-records.co.uk/dc.asp?dc=D_CDA66341%2F2"
      ],
      [
        "肖邦比赛 · Rubato 的几种解释",
        "https://www.chopincompetition.pl/en/newsroom/how-did-chopin-play-vol-5?id=89&type=news"
      ]
    ]
  },
  etude: {
    "title": "肖邦怎样让技巧承担音乐",
    "question": "把速度放慢，练习曲里还有什么值得保留？",
    "sections": [
      [
        "Op.10 第 1 首 · 大跨度的方向",
        "整首依赖不断展开的分解和弦。和声更替、每次上行高度、回落方向，决定许多小音怎样连成长线。与巴赫 C 大调前奏曲并读，能看到同样保持分解型，却有不同的空间尺度。",
        "标出每次折返点与下一次低音到达。谱面横跨几个八度，不代表远处几个键需要同时按住。"
      ],
      [
        "Op.10 第 2 首 · 一只手内部的分工",
        "快速半音线常由右手三、四、五指承担。拇指与食指还顾及短促的内层和声，左手借断奏低音与和弦标拍。最容易施力的手指未必负责最该突出的声音。",
        "如果只要半音上行，单线就能做到。这种分工的价值在于还需要清楚的和声节奏、外层流动和另一手的独立任务。"
      ],
      [
        "Op.10 第 5 首 · 流动与落点",
        "右手主要在黑键上的快速三连分组，遇上左手鲜明的和弦落点。一层保持轻捷，另一层让人听清乐句如何着地。",
        "把右手看成运动层，再把左手读成重音图。若两边每个短音都同样响，重心就会被密度取代。"
      ],
      [
        "Op.25 第 2 首 · 分组的独立性",
        "两只手都流动，上层持续向前展开，下层围绕较小的圈子循环。各自的分组和线条长度不同。把不同长度的运动塞进同样的重音，会压扁两层关系。",
        "旧稿有些连音只是局部加速。下一次先说明它接续哪条节奏，跨过哪个重音，在哪里重新会合。"
      ]
    ],
    "refs": [
      [
        "Hyperion · 肖邦练习曲的技术背景",
        "https://www.hyperion-records.co.uk/dc.asp?dc=D_CDH55380"
      ],
      [
        "PTNA · Op.10 No.2",
        "https://enc.piano.or.jp/en/musics/20767"
      ],
      [
        "PTNA · Op.10 No.5",
        "https://enc.piano.or.jp/en/musics/20770"
      ],
      [
        "PTNA · Op.25 No.2",
        "https://enc.piano.or.jp/en/musics/20785"
      ]
    ]
  },
  inner: {
    "title": "舒曼、勃拉姆斯与李斯特，三种藏起来的旋律",
    "question": "内声不够清楚，就一定要加重它吗？",
    "sections": [
      [
        "舒曼 · 《幽默曲》Op.20",
        "一处三行谱把中间一行标成内在声部。一种解释是让演奏者在心里听见这条轮廓，借它给实际奏出的切分音和十六分音符分句。第三行谱的存在未必意味着需要额外发出每个音。",
        "如果目标是让碎片在听者心中连成一句，可以先安排它们的时值和重心，再判断是否真的需要另加一条响亮的线。这个读法仍属于解释。"
      ],
      [
        "勃拉姆斯 · 降 E 大调间奏曲 Op.117 No.1",
        "Cubero 讨论一条藏在上方覆盖音之下的摇篮曲旋律。中声部有时浮到最上面，最后又回到织体内部。那一个高音可以反复存在，听者仍然能跟住下面的歌。",
        "找旋律时看哪一层有呼吸、方向与句尾。最上面每次奏出的音，可能只是在维持一个场景。把它们全部加重，恰好会掩盖真正的线。"
      ],
      [
        "塔尔贝格与李斯特 · 三手效果",
        "塔尔贝格常让两手交替维持分解运动，同时在中间传递旋律。李斯特《叹息》也让人想到双手怎样分担一条歌。PTNA 的演奏者给出个人指法，在第 13–21 小节把旋律中的分解八度交给右手，换取连贯，左手因而更忙。",
        "手的数量、谱表的数量、听觉层数不必相同。所谓三手效果的要点是让听者能同时追踪低音、中间歌声和上面的流动。允许换手，也可以为了语气稳定而少换手。"
      ]
    ],
    "refs": [
      [
        "Hyperion · 舒曼《幽默曲》",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W10528_68186"
      ],
      [
        "Cubero · 勃拉姆斯钢琴作品中的内声，§3.2",
        "https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.cubero.pdf#page=1"
      ],
      [
        "Hyperion · 李斯特与塔尔贝格的歌剧改编",
        "https://www.hyperion-records.co.uk/dc.asp?dc=D_CDA68320"
      ],
      [
        "PTNA · 李斯特《叹息》的个人指法方案（英译）",
        "https://enc.piano.or.jp/en/musics/23714"
      ],
      [
        "Robb · 想象中的补充音响",
        "https://mtosmt.org/issues/mto.15.21.3/mto.15.21.3.robb.html"
      ]
    ]
  },
  transfer: {
    "title": "从歌曲到独奏，李斯特改了哪一层",
    "question": "钢琴扮演好几个人，什么时候可以偏离原来的人声和伴奏？",
    "sections": [
      [
        "先把两个人分清",
        "门德尔松《无词歌》Op.38 第 6 首《二重唱》要求突出两条旋律。高声与次中音先交替，再汇合。先靠音区、应答次序认出两个人，合起来时才有机会继续追踪。",
        "两条线一上来便同节奏、同方向，听众可能只认出加厚的一条。先找副旋律独自开口的时刻。"
      ],
      [
        "同一首歌的多种答案",
        "Leslie Howard 的版本说明里，李斯特改编舒伯特《天鹅之歌》时在《城市》提供不同备选。有的照顾键盘音域，有的降低技术负担，有的对同一材料提出不同读法。",
        "给备选谱段注明它解决的具体问题。十度滚开与整句重写节奏都能改变弹法，后者还会改变角色的语气。"
      ],
      [
        "从三连到二分",
        "《告别》的一种备选在后半把额外的三连划分换回二分。《海上寂静》的一个版本则用简单和弦代替低音震音和半音线。",
        "改变单位拍里的运动，会改变和声停留时的时间感。删音后若需要的声音没了，要决定由别的声部接管，还是有意让它退场。"
      ],
      [
        "华彩也能回答开头的问题",
        "Leong 与 Korevaar 分析拉威尔《左手钢琴协奏曲》开头，指出钢琴独奏进入后，乐队留下的调性疑问才获说明。音区动作与和声大方向可以分层读。文中还举了一个更细的例子。拇指独自唱旋律，手又要跳去弹低音，谱上要求的歌唱性连贯只能靠音响营造。",
        "先给华彩一个尚待回答的问题，再决定它的音型和长度。若删掉后句法、声部和情绪全无变化，重新想它为何占这么长。"
      ]
    ],
    "refs": [
      [
        "门德尔松 · 《无词歌》Op.38",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W3999_66221"
      ],
      [
        "Leslie Howard · 舒伯特歌曲改编备选版本",
        "https://www.hyperion-records.co.uk/dc.asp?dc=D_CDA66957%2F9"
      ],
      [
        "Leong 与 Korevaar · 拉威尔左手协奏曲",
        "https://www.mtosmt.org/issues/mto.05.11.3/mto.05.11.3.leong_korevaar.php"
      ]
    ]
  },
  cycle: {
    "title": "一首长曲怎样认出自己的开头",
    "question": "多次回来的材料，为什么听着像经历过变化？",
    "sections": [
      [
        "舒曼 · 《狂欢节》Op.9",
        "几组彼此接近的音名动机贯穿性格迥异的小曲。题作“斯芬克斯”的地方把它们独立写出来，演奏时却常略过。这些音可以组织作品，即使听众未必知道名字的来历。",
        "一个记忆点能在节奏、音区或和声里被认出。给它附一个文字故事，却不在音乐里安排可辨的联系，听众无从追踪。"
      ],
      [
        "穆索尔斯基 · 《图画展览会》",
        "“漫步”把看画的人也写进组曲。走向《古堡》时，气质有所收敛。到《未出壳的雏鸡之舞》之前，它升到较高的音区，先透露了即将出现的轻巧。中间也有图画直接相接。",
        "这里的高八度是一种预告。读旧稿时，判断音区要向后多看一句。若下一段已经在高区，提早移高可能让转折更自然。"
      ],
      [
        "李斯特 · b 小调奏鸣曲 S.178",
        "开始时低音中的反复音带着威胁感，后来衍生出很柔和的歌唱。主题变形保留了一处辨认线索，也改变了它周围的速度、音色与句法。尾声极快的八度之后逐步归静。",
        "同一动机可以由推动者变为安慰者。把原样回放、换音色重述、改变性格三种回归分开判断。"
      ],
      [
        "什么情况下不必回来",
        "“漫步”有时明确登场，有时让下一幅画直接进入。李斯特的快速段也没有把热度一直推到最后一个和弦。整曲的连贯可以跨过一个没有显性主题的段落。",
        "若前一段已经留下一个未解决的音、一个没结束的节奏或一个清晰的问题，先检查它能否承担连接，别再叠一次完整副歌。"
      ]
    ],
    "refs": [
      [
        "Hyperion · 舒曼《狂欢节》",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W2912_915646"
      ],
      [
        "Hyperion · 穆索尔斯基《图画展览会》",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W8455_67896"
      ],
      [
        "Hyperion · 李斯特 b 小调奏鸣曲",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W771_67085"
      ]
    ]
  },
  peak: {
    "title": "高潮之前、之中与之后",
    "question": "最响的一拍已经过去，为什么高潮可能还没结束？",
    "sections": [
      [
        "先分开几个高点",
        "旋律的最高音、力度最强处、声部最密处和调性最确定的位置可以分离。Lee 讨论真实主义歌剧时，把一次起落拆为发动、增强、高点与消退，高点前还可能有延宕。",
        "这是借用歌剧研究来提问。真实钢琴作品不必逐项满足。拿一份稿子分别标出以上几个位置，先看它们是否恰好堆到同一拍。"
      ],
      [
        "增强可以与稳定共存",
        "Lee 也讨论一个阶段的参数与另一个阶段重叠的情形。例如句长仍然规整，力度已开始增加。一层保留预期，另一层使张力升高。",
        "复盘旧稿那处渐强，先查被删的声部是否已完成回答。若还悬着，就让它解决、转交或变为另一种音型。音符总数减少本身不能作结论。"
      ],
      [
        "高点前可以等，高点后也能继续",
        "和声在属区停留时，旋律可以继续抬高。反过来，旋律到顶以后，内声还能做一次回答，低音稍后再抵达目标。放慢表面的变化，可能让听众更清楚听见解决。",
        "若高潮只有两小节，先看其中几拍用于进入，几拍用于离开。若两者相接，中间根本没有时间把新的强段说完。"
      ],
      [
        "回落有好几种分量",
        "肖邦 Op.48 第 1 首回归时维持强化后的运动，李斯特 b 小调奏鸣曲在华丽八度后逐渐归静。一个让旧材料承接新重量，一个给先前的激动留出远景。",
        "下一次要连着前后句判断。强段可以早出现，后面也可以重新归静。关键在于本次到达以后，还有什么需要被听完。"
      ]
    ],
    "refs": [
      [
        "Ji Yeon Lee · 歌剧中的高潮与变体",
        "https://mtosmt.org/issues/mto.20.26.2/mto.20.26.2.lee.html"
      ],
      [
        "肖邦夜曲 Op.48",
        "https://www.hyperion-records.co.uk/dc.asp?dc=D_CDA66341%2F2"
      ],
      [
        "李斯特 b 小调奏鸣曲",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W771_67085"
      ]
    ]
  },
  colour: {
    "title": "拉赫玛尼诺夫、德彪西、拉威尔与巴托克",
    "question": "和声、节奏、音区、力度，有哪一项能在段落变化时留下来？",
    "sections": [
      [
        "拉赫玛尼诺夫 · Op.23 前奏曲",
        "第 5 首用进行曲外段包住歌唱性中段。第 6 首的装饰性伴奏与第 7 首的托卡塔式推进不是同一种快。第 8 首则长时间维持一种右手形态，探索这种限制能容纳的变化。",
        "速度相似不代表功能相同。选择一段密集音型以前，先说明它是围绕歌声、独自推动，还是作为固定背景让其他线条变化。"
      ],
      [
        "德彪西 · 《水中倒影》",
        "Waters 用 ABACA 读这首作品，关注的是桥接过程。某个短动机或和声过程越过段落边界。第 34 小节甚至能从两个方向解释，单看那一小节很难决定它属于哪边。",
        "过渡可以是一段独立音乐，也可以仅仅是两层在不同时间完成交接。检查接缝时，应分别标出旧动机结束、新低音出现与旋律换气的时刻。"
      ],
      [
        "拉威尔 · 《绞刑架》",
        "贯穿全曲的钟响意象由降 B 固定音型维持。它先于旋律出现，在许多彼此分开的短动作之间仍在延续。Fillerup 把这层持续与其他层的断续放在一起讨论。",
        "绝对不动的参照层能让周围的变化变得更明显。若想保留停滞感，不能因为某层重复太久就自动把它改掉。"
      ],
      [
        "巴托克 · 《小宇宙》",
        "第一册就包括齐奏、问答、模仿与倒影。到末册，六首保加利亚节奏舞曲成为整套教材的收束。可以把节奏分组单独拿出来研究，再观察它如何与音高运动结合。",
        "例如同样八个等长单位，分成 3＋3＋2 或 2＋3＋3，最后一下重心就不同。这是说明分组的自拟数字例子，不对应指定小节。"
      ]
    ],
    "refs": [
      [
        "Hyperion · 拉赫玛尼诺夫 Op.23",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W6689_66081"
      ],
      [
        "Waters · 《水中倒影》中的连续性",
        "https://mtosmt.org/issues/mto.12.18.3/mto.12.18.3.waters.html"
      ],
      [
        "Fillerup · 《绞刑架》的时间策略",
        "https://www.mtosmt.org/issues/mto.13.19.1/mto.13.19.1.fillerup.php"
      ],
      [
        "Boosey & Hawkes · 《小宇宙》第一册",
        "https://www.boosey.com/publications/sheet-music/Bartok-Bela-Mikrokosmos-Vol-1/3250"
      ],
      [
        "Henle · 六首保加利亚节奏舞曲",
        "https://www.henle.de/Six-Dances-in-Bulgarian-Rhythm-from-Mikrokosmos/HN-1411"
      ]
    ]
  },
  palette: {
    "title": "调式、平移与二十世纪的音响",
    "question": "当属到主的推动减弱，还有哪些东西能让人听到变化？",
    "sections": [
      [
        "先找中心，再给音阶命名",
        "同一批白键可以支持 C 大调，也可围绕 D 形成多利亚调式。后者的自然六级与自然小调有区别。要综合反复落点、持续低音和旋律停靠，不能只看调号。",
        "若低音固定、上层一个音变化，先听色彩有没有变。每次都让低音跟着换根，会抹掉原有中心。"
      ],
      [
        "德彪西 · 《帆》",
        "整音音阶把八度分成六个全音，缺少通常导音到主音的半音吸引。《帆》以整音材料为主，途中用短暂的五声音阶段落对照。两边都能避开半音，音程分布却不同。",
        "和声方向变弱时，比较音区、密度、重复音和材料出现的次序。只从罗马数字找推动，容易漏掉真正的变化。"
      ],
      [
        "拉威尔 · 《悼念公主的帕凡舞曲》",
        "普吉特湾大学教材把第 27 小节列为属九和弦平行移动的例子。固定音程形状平移与依照音阶逐级移动，都能让一组声音同向走，后者可以改变内部和弦性质。",
        "严格对位希望声部独立，平移却可能希望整个音块听成一条带颜色的线。先明确目标再做检查。"
      ],
      [
        "同样短，听的依据也会不同",
        "普罗科菲耶夫《瞬间幻想》用二十首小曲并置性格。Lal 对勋伯格 Op.19 第 2 首的研究则从音程关系与音级地位讨论紧张和缓解。后者是一种分析提案。",
        "读一首短曲，先找它建立的预期和一次足以改变预期的事件，再考虑是否需要更多技术。"
      ]
    ],
    "refs": [
      [
        "印象主义的调式、扩展和弦与平移",
        "https://musictheory.pugetsound.edu/mt21c/Impressionism.html"
      ],
      [
        "德彪西前奏曲与《帆》",
        "https://www.hyperion-records.co.uk/dc.asp?dc=D_SIGCD911"
      ],
      [
        "普罗科菲耶夫 Op.22",
        "https://www.hyperion-records.co.uk/dw.asp?dc=W14315_67896"
      ],
      [
        "Lal · 勋伯格 Op.19 第 2 首中的和声性质",
        "https://mtosmt.org/issues/mto.24.30.1/mto.24.30.1.lal.html"
      ],
      [
        "音阶与音集合",
        "https://openmusictheory.github.io/scales2"
      ]
    ]
  },
  junctions: {
    "title": "四处接缝的细读",
    "question": "钢琴谱上已经换段，为什么上一段还留在耳边？",
    "sections": [
      [
        "贝多芬 Op.31 第 2 首 · 第 41 至 63 小节",
        "第 41 小节到了新调的半终止。属持续音一直留到第 54 小节，第 55 小节才转至第一转位主和弦。若只看低音，很容易把第 55 小节当成新主题的起点。Caplin 讨论另一种划分，把第 42 至 63 小节读为完整的副部主题，第 55 小节起已进入它的终止乐句。",
        "一个低音能先像上一段的余响，后来却被听成新主题的开端。要检验这两种划法，可以从第 63 小节的终止反方向追问，谁先提出了刚刚被回答的问题。"
      ],
      [
        "同一个接缝 · 演奏者听见的时刻",
        "Schmalfeldt 在回应的第 14 段提出，第 41 小节虽有突弱，交锁的音型已经带着强烈的运动感。可以等到第 50 小节渐强时才意识到段落改变，但她自己在第 45 小节左右，已从逐渐抬高的音区听到新的推动。",
        "谱面分界、意识到新段的时刻、演奏者开始改变重心的时刻，可以分属于三处。要纠正生硬过渡，先把这三处圈出来。"
      ],
      [
        "德彪西《水中倒影》· 第 34 至 35 小节",
        "第 34 小节撤下琶音，放宽刚出现过的短动机。叠部回来时，原先的和弦式陈述改为分解形式，延续了先前的音色。Waters 对和声给出两种解释，一种让相同功能延伸到分界以后，另一种认为和声已经更换，连续感来自保留的动机和短暂延续的低音。",
        "同一件事能在一层中断，在另一层继续。想撤掉伴奏时，先看它最显眼的轮廓是否能交给即将出现的材料，哪怕只保留一小会儿。"
      ],
      [
        "肖邦 Op.28 第 17 首 · 速度与响度分开",
        "Rothstein 在第 21 段谈到自己的处理。爬到高点后，他在下行模进中一面减弱一面加速。另有两处持续音，他反而愿意在调性暂时不动时让表面向前赶。这是演奏者的读法，不能当作谱面命令。",
        "“渐弱就放慢”“渐强就加音”都把可以独立变化的事捆在一起。先判断哪一条线在退、哪一条仍在跑，再决定两手是否一起改变。"
      ],
      [
        "歌剧给钢琴的反例 · 没有落稳的高点",
        "Lee 在第 3.11 节分析一种没有充分兑现的高点。上一轮的张力没有消完，反而发动了下一轮更收敛的起伏。局部有中断，长距离的关联却由没有完成的期待维持。",
        "这也说明要小心修订。真正的断裂值得改，有意被打断的句子却不宜一概抹平。听者能否辨认后来接续的内容，仍需另做试听。"
      ]
    ],
    "refs": [
      [
        "Caplin · 《暴风雨》呈示部分析",
        "https://mtosmt.org/classic/mto.10.16.2/mto.10.16.2.caplin.php"
      ],
      [
        "Schmalfeldt · 对《暴风雨》分析的回应",
        "https://mtosmt.org/classic/mto.10.16.2/mto.10.16.2.schmalfeldt3.php"
      ],
      [
        "Waters · 《水中倒影》中的连续性",
        "https://mtosmt.org/issues/mto.12.18.3/mto.12.18.3.waters.html"
      ],
      [
        "Rothstein · 肖邦降 A 大调前奏曲中的弹性速度",
        "https://www.mtosmt.org/issues/mto.05.11.1/mto.05.11.1.rothstein.html"
      ],
      [
        "Lee · 高潮的不同走向",
        "https://mtosmt.org/issues/mto.20.26.2/mto.20.26.2.lee.html"
      ]
    ]
  },
  exchange: {
    "title": "换手、交换声部与旋律倒影",
    "question": "一段旋律到了左手，怎样判断变化发生在手指、音区，还是两条旋律之间？",
    "sections": [
      [
        "先追两条线，再给写法命名",
        "右手把一个音交给左手，原来的旋律可以留在同一音区。若主旋律与对旋律各自延续，后来两者的上下位置互换，才有理由检查可逆对位。另有一种常见的“倒过来”，上行改下行、下行改上行，叫旋律倒影。它可以在原来那只手上完成。",
        "《ninelie》第 31 小节的左手已经在唱，右手还用八度加强。第 32 小节右手换了回答。这里能确认的是加倍逐渐撤出，光凭旋律到了左手，无法认定两条原有旋律互换了位置。"
      ],
      [
        "上下交换以后，为什么要重查五度",
        "在八度可逆对位里，三度与六度互换，五度会转成四度。两声部严格写作里，原来能直接落稳的五度，调换后可能在低音上方形成需要处理的四度。若原来把五度安排成经过或辅助的音程，换位后就有机会自然解决。",
        "先问这个四度的下方还有没有独立的低音。多声部钢琴和弦内部也可以含四度，不能把严格二声部中对低音的限制照搬到所有内声。十二度换位还要另查六度，因为那时它会转成七度。"
      ],
      [
        "巴赫在相似句尾改变了哪一步",
        "UCSB 的讲义把第一首创意曲第 1–2 小节与第 7–8 小节并排。原先在低处的线条跳进，上下互换后，相应位置却改为级进。照搬原先的跳进，会在新句的强拍得到不合该处语法的四度。",
        "模仿时最有用的线索恰好在两句开始不同的地方。先查新低音，再决定要不要保留原句最后的跳进。能认出前句，也能听到新的一句有自己的方向。"
      ],
      [
        "一首赋格怎样让旧材料再度有用",
        "按荷兰巴赫协会对《平均律》第二卷第九首赋格的分段，先认识主题，再看到后一个入口提早、第二个主题加入、原主题倒影以及装饰。后面还将先前出现过的组合与变化后的主题并置。",
        "紧接模仿改变进入的时机，倒影改变音程方向，装饰改变表面节奏。把这三件事分开看，就能说明第几次回归让人开始期待新的回答。"
      ],
      [
        "回到浪漫派钢琴，听一条线怎样藏进另一条",
        "肖邦《摇篮曲》Op.57 第 7–10 小节，切分的中声部与主题相答。到第 15–18 小节，作品导读把识别主题的线索指向装饰小音符。原先占据前景的东西，可以缩短、散开，同时低音仍让听者认得原来的步态。",
        "若把所有短音都删掉再找主旋律，可能恰好删掉了最重要的线索。缩减织体前，先沿上一句的重音、方向和落点找对应，再看它属于哪一只手。"
      ]
    ],
    "refs": [
      [
        "UCSB · 巴赫第一首与第八首创意曲中的可逆对位",
        "https://rothfarb.faculty.music.ucsb.edu/courses/103/invertible-cpt.html"
      ],
      [
        "Ithaca College · 八度与十二度可逆对位，巴赫第九首创意曲",
        "https://musictech.ithaca.edu/MusicTech/Form/Handouts/DblCpt.html"
      ],
      [
        "荷兰巴赫协会 · BWV 878 赋格的五个阶段",
        "https://www.bachvereniging.nl/en/bwv/bwv-878"
      ],
      [
        "肖邦大赛 · 《摇篮曲》主题在各变奏中的位置",
        "https://www.chopincompetition.pl/en/compositions/121?stage=2439"
      ]
    ]
  },
  arrival: {
    "title": "听见回归之前，哪些东西已经回来？",
    "question": "一首曲子的音型、调性、速度和重音可以分别回来。怎样辨认其中最先被听出的那一项？",
    "sections": [
      [
        "贝多芬把几个答案分开放",
        "依照 Ofcarcik 对 Op.110 终乐章的分析，第 132–136 小节从小调终止转到大三和弦，反复后以分解和弦引出第二段赋格。主题此时以倒影出现，调性也还在 G 大调。第 153 小节主题已恢复原来的方向，到 174 小节才同时听到原形、原调和支持稳定节拍的十六分音符。",
        "如果把第 153 小节叫作回归，还需要回答后面二十余小节在等什么。如果只在第 174 小节标记回归，又会漏掉先前已经认得出的主题。两处分别回答了不同的问题。"
      ],
      [
        "同一种快音，先使人不稳，后来扶住拍子",
        "按这篇分析，第 160 小节低处拉长的主题与右手压缩的主题挤在一起。168 小节上方出现更短的形态，170 小节右手内部还能找到倒影。到 174 小节，持续的十六分音符把拍子交代得更清楚。",
        "高潮处保留快音也可以让人松一口气。要听的是哪一层从自由进出变成稳定的陪伴，哪一层终于有足够长的时间把一句唱完。"
      ],
      [
        "舒伯特的两种小节线",
        "D.899 第三首的原调是降 G 大调，拍号为 4/2。PTNA 的两篇解说都提到，初版改成了 G 大调和 2/2。遇到小节编号不一致的版本，先找旋律的长短分组、低音的转换和中层音群的位置。拍号的分母没有变，单凭小节变短推不出演奏要快一倍。",
        "中段转向降 E 小调，低处更迫切，中层的连续运动仍在。先用这些特征定位，再找解说所指的第 53 小节低音颤音。版本只按文献对读，尚未逐页校勘手稿和初版。"
      ],
      [
        "肖邦的一枚降号为什么会改变距离",
        "《摇篮曲》第 43 小节的颤音，Henle 编者讨论了学生用谱上的一处补记。主音作重降 B 时，上邻音若读降 C，距离是全音。若读重降 C，距离就只有半音。补记把问题揭示出来，却没有让所有来源归于同一解释。",
        "把两个读法带回和声里，分别听哪一个音与旁边的旋律挨得更近，哪一个更突出。演奏时选一种，研究笔记里保留另一种，也保留对批注归属的疑问。"
      ],
      [
        "回归可以只说前半句",
        "Rothstein 把肖邦 Op.28 第 17 首分析成带引子与尾声的五部回旋结构。第二次 A 只出现前句，最后一次 A 下方有主音持续低音。按他的分组听，低音的重击之后，两小节旋律可以听作一次长长的回应。",
        "谱面和声在正拍更换，不妨碍一条旋律仍在回应上一拍。遇到重复太多的段落，除了换伴奏，还可以改变它说到哪里，或者让同一乐句这次接着另一个低音说。"
      ],
      [
        "听得出变化和看得出变化有多远",
        "Repp 用电脑控制的钢琴，在原本等时、等力度的旋律中改变局部时值或力度。变化是否容易被发现与位置有关。时值变化的结果同钢琴家的表现性处理关联更明显，力度方面还受到相对音高或音高变化方向的影响。",
        "这项实验考察简化的旋律。旧稿里的声部更复杂，不能由一次力度值上升直接推出旋律一定更清楚。先比较哪个音区、哪一拍变了，再把结论留给听觉。"
      ]
    ],
    "refs": [
      [
        "Ofcarcik · 贝多芬 Op.110 终乐章的多条叙事线，例 11–12",
        "https://mtosmt.org/issues/mto.20.26.2/mto.20.26.2.ofcarcik.html"
      ],
      [
        "PTNA · 舒伯特 D.899 第三首，两篇日文解说",
        "https://enc.piano.or.jp/musics/21487"
      ],
      [
        "Henle · 肖邦《摇篮曲》第 43 小节的邻音",
        "https://www.henle.de/blog/en/2015/04/27/about-the-difficulties-of-notating-ornamentation-%E2%80%93-the-riddle-of-a-neighbouring-trill-tone-in-chopin%E2%80%99s-berceuse/"
      ],
      [
        "Rothstein · 肖邦降 A 大调前奏曲的分组与速度",
        "https://www.mtosmt.org/issues/mto.05.11.1/mto.05.11.1.rothstein.html"
      ],
      [
        "Repp · 旋律中时值与力度变化的可察觉性（摘要）",
        "https://pubmed.ncbi.nlm.nih.gov/8539097/"
      ]
    ]
  },
  "florid": {
    "title": "琶音里藏着哪两个音在等解决？",
    "question": "一串音经过和弦的三音、五音和七音，怎样听出其中还有一条慢得多的线？",
    "sections": [
      [
        "先用两个声部认出挂留",
        "想象一条上声部在前一个和弦里平稳地停住。低音换了，上方仍留在原音，两者形成需要解决的不协和音程。上方随后下行一步，回到协和。准备、挂留、解决这三件事要沿着同一条线找。",
        "只在一个和弦上标 sus4，看不见前一刻这个音从哪里来。若它在重拍才突然闯入，就要考虑倚音等其他解释。流行和弦也可以把四度当作持续的色彩。"
      ],
      [
        "第五类对位把解决拆开",
        "Lehmann 第九课图 82 在挂留与解决之间插入别的音。按他的练习限制，若从挂留音跳走，中途落到的音要和另一声部协和。用一对短音绕行时，进入与离开的方向也受限制。这些写法都还保留着原来那次解决的大致节拍位置。",
        "先把中间几颗音暂时遮住。若剩下的两个音恰好在预想的位置接上，再逐一放回，听中间是在绕路、重申挂留，还是另起了一句。严格练习的限制适用于这一步的分析。"
      ],
      [
        "莫扎特把同一处摩擦翻到另一边",
        "据 Braunschweig 例 29，K.310 第一乐章第 43–49 小节，两个声部先由二度走到三度，重说时改由七度走到六度。把相距二度的两个音上下交换，恰好会得到七度。两种写法都帮助呈示部收束。",
        "二到三、七到六说的是这两条线在同一时刻相隔多远。它们可以在和弦内部，数字也不指和弦根音在调里的级数。先锁定两条线，再看它们和最低音合起来是什么和声。"
      ],
      [
        "相同的音程关系也能把乐句往前推",
        "同一篇研究的例 42 看到 K.310 第二乐章第 46–47 小节。这里的二度到三度出现在模进中，声部解决和低音移动先后发生。一次不协和解决以后，低音又把相似关系带到另一个位置。",
        "拿它和第一乐章对读。若解决以后原样的走法还在别的高度继续，宜让伴奏的脉搏过线。把每次小解决都弹成句终，会切断整串模进。"
      ],
      [
        "肖邦把这两条线交给同一只手",
        "例 30 讨论升 f 小调夜曲 Op.48 第 2 首第 3–6 小节。最上方有一条级进下行，左手的琶音内部另藏着二度到三度。把每个琶音只读成最低音加和弦名称，这一层很容易漏掉。",
        "我会先在左手找几次相似高度的落点，检查前一个音是否保持到和声变化、后一个音是否应答。再把整个琶音放回来。若它们之间缺少可追踪的连接，就保留分解和弦的读法。"
      ]
    ],
    "refs": [
      [
        "Lehmann · 花式对位与挂留的装饰性解决，图 82",
        "https://www.gutenberg.org/files/16342/16342-h/16342-h.htm"
      ],
      [
        "Braunschweig · 和弦中的不协和音，例 29、30、42",
        "https://mtosmt.org/issues/mto.23.29.4/mto.23.29.4.braunschweig.html"
      ]
    ]
  },
  "closure": {
    "title": "音乐已经结束，还是又开始了一句？",
    "question": "低音落稳、旋律抵达、伴奏停下，三件事可以错开多久？",
    "sections": [
      [
        "只听头五小节会遇到的难题",
        "莫扎特 K.279 第一乐章开头，第 3 和第 5 小节的主和弦很像标点。Hutchinson 与 Poon 把旋律的表层起伏还原后，认为两次相似的开场都还在延长主音。前一次回到原处，恰好让后一次重复有了出发点。",
        "先试着在第 3 小节停读。再读到第 5 小节，把刚才那一处与第二次回归相对照。短句可以有自己的呼吸，同时仍属于更长的开场。"
      ],
      [
        "第十小节发生了什么",
        "同一分析把第 5 小节以后看成旋律真正展开的地方。它在第 8 小节走到第五级，接下来的下降在第 10 小节遇到阻碍进行。第 11–12 小节重来，才把下降带回主音。",
        "到主和弦有时只够让短句重新起步。有时阻碍进行把最后一截留待重说。区分两者，要说明上一句许下了什么，以及下一句从哪里再来。"
      ],
      [
        "《暴风雨》的两种句尾相差十二小节",
        "据 Caplin 对 Schmalfeldt 观点的转述，贝多芬 Op.31 第 2 首第一乐章在第 75 小节一再回避终止，要到第 87 小节才真正落稳。难点很实际。第 74 小节的属和声之后，最低处仍是 E，期待中的 A 没有落在最低声部。",
        "Caplin 的分析保留第 75 小节为终止点。暂把持续低音单独放到一边，上方的和声已经围绕主和弦延长。第 87 小节虽很肯定，前面却难以再找出一组新的终止进行。这是两种分析的分歧。"
      ],
      [
        "停在七十五，后面还剩什么",
        "按后一种读法，第 75–78 小节的四小节材料完整重复一次。第 83–84 小节缩成两小节，第 85、86 小节各一小节，最后缩到半小节。越说越短的单位，把同一个结论再三说清。",
        "另一个值得比较的地方在第 63 小节。两小节材料也重复了，音区却越开越大，后来接着展开。重复和缩短本身都不能决定方向，还得看旋律正打开怎样的空间。"
      ],
      [
        "换成流行曲，终止的信号也会变",
        "Stroud 区分副歌后的两种作用。一种接在已经实现的高点后继续收束，另一种把副歌累积的力量带到后面才释放。判断时还要留意间奏能否独立引向下一段。",
        "对照《One Last Kiss》的 J 与 M。先问前面在积累什么，再听新段有没有兑现。这个比较只借用了观察高点位置的方法，不能由两个段落字母直接推定它们在原曲中的名称。"
      ]
    ],
    "refs": [
      [
        "Hutchinson 与 Poon · 莫扎特 K.279 的句尾，例 17–20",
        "https://www.mtosmt.org/issues/mto.22.28.2/mto.22.28.2.hutchinsonpoon.html"
      ],
      [
        "Caplin · 《暴风雨》呈示部的两种结尾读法，§16–23",
        "https://mtosmt.org/classic/mto.10.16.2/mto.10.16.2.caplin.php"
      ],
      [
        "Stroud · 副歌之后的收束与高潮",
        "https://www.mtosmt.org/issues/mto.22.28.2/mto.22.28.2.stroud.html"
      ]
    ]
  },
  "edition": {
    "title": "读到不同版本，哪一个八度该留下？",
    "question": "同一处有单音、八度或整颗和弦，怎样区分手稿证据、编辑建议和今天的改编选择？",
    "sections": [
      [
        "一颗低音和一个大三和弦",
        "Henle 公布的莫扎特 K.331 手稿对照中，第一乐章第六变奏第 116 小节左手最后一下，旧版是低处的 A 大三和弦，手稿只写一个低 A。这一处右手使用 C 谱号。比较以前，要把两行重新认清。",
        "只记和弦功能很可能察觉不到差别。单音让低处只发出一个落点，大三和弦还会把三音和五音一并按响。即使要为现代钢琴增加厚度，也值得先听清原来的留白。"
      ],
      [
        "错一个音还会读错一句话",
        "同一对照的小步舞曲第 3 小节，旧版最后一音是升 C，手稿在较低的 A 上结束，并有覆盖全小节的圆滑线。第 33 小节再遇到这句，校读也要跟过去。",
        "若只在音高表里修正最后一个键，旧的断句可能还留在演奏里。应当把该音和前面几次起音的连贯程度一同检查。这里依据编辑展示的对照，未独立校勘整部手稿。"
      ],
      [
        "两份可靠的谱可以真的不一样",
        "肖邦 Op.58 留有供德国版使用的誊清手稿。法国初版的第二次印本有大量改动，编者认为肖邦参与了校订。第一乐章第 74–75 小节通向结束部的连接，两者就有不同写法。编者分别呈现两套文本。",
        "若处处挑手稿与校订印本中自己偏爱的版本，最后可能没有任何一份历史材料能和整首相符。改编可以主动混用，但要在记录里交代从哪里开始自行取舍。"
      ],
      [
        "连线决定这个音要不要再弹",
        "第三乐章第 5–8 小节的法国初版两次印本还涉及左手的分句。编者推测修订意在澄清那是圆滑线，避免被误作延音线。",
        "遇到相同音高，先检查符干和声部分配，再对照平行乐句和版本说明。把应该重弹的一次起音合并掉，会直接改变伴奏的脉搏。"
      ],
      [
        "补八度究竟恢复了什么",
        "Gertsch 并列讨论贝多芬两处低音。Op.10 第 3 首第一乐章有一段相似材料放在高五度处，可以支持低处补八度的演奏建议。Op.14 第 1 首第一乐章则有单独突出的强音八度，周围是单线低音。新版没有沿用旧编者的补音。",
        "改编里我会分别问，原来的低线是否因为键盘边界被迫折回，某一次加倍是否专门承担重音。前者可能值得延伸，后者若处处补齐，最该突出的那一下便不再特别。"
      ]
    ],
    "refs": [
      [
        "Henle · 莫扎特 K.331 手稿的两处异文",
        "https://blog.henle.de/en/2015/05/25/the-music-world-will-sit-up-and-take-notice-on-the-new-urtext-edition-of-mozart%E2%80%99s-piano-sonata-in-a-major-kv-331/"
      ],
      [
        "Henle · 肖邦第三奏鸣曲的德法两种版本",
        "https://blog.henle.de/en/2023/10/09/a-difficult-case-chopins-b-minor-sonata-op-58-in-urtext/"
      ],
      [
        "Henle · 贝多芬奏鸣曲里要不要添低八度？",
        "https://blog.henle.de/en/2015/05/11/is-it-ok-to-add-them-%E2%80%93-the-%E2%80%9Cmissing%E2%80%9D-low-notes-in-beethoven%E2%80%99s-piano-sonatas/"
      ]
    ]
  },
  "pedal-time": {
    "title": "指尖、弦槌和踏板，各在什么时候动？",
    "question": "听见旋律早了一点，能否据此要求手指早落？速度变了，换踏板又该跟谁走？",
    "sections": [
      [
        "耳朵听到的先后，和手指做的先后",
        "Goebl 的研究让 22 位钢琴演奏者弹奏肖邦 Op.38 与 Op.10 第 3 首选段。旋律先响的现象在弦槌击弦时很明显，回推到手指接触琴键的时刻，平均差别接近消失。击键速度不同，弦槌走完行程所用的时间也会变。",
        "观察到旋律先响，并不足以要求右手每拍提前。若用 MIDI 做分层，先核对音符起点、力度与音源的发音延迟分别代表什么，避免重复制造同一效果。"
      ],
      [
        "听者凭什么找到内声",
        "Goebl 与 Parncutt 又把问题倒过来，在单个和弦、连续和弦和肖邦片段里改变音的相对强度与起音先后。相对强度对突出感很重要，提前或推迟的影响随条件而异。",
        "对照《Sincerely》K 段。最高处的分解音与中间旋律有时同时起音，有时交错。先找到重合的那几下，检查高音有没有一直压住中间。完全错开的地方则要听前一个高音还拖着多长的尾巴。"
      ],
      [
        "速度加快一倍，踏板时间不必缩成一半",
        "Repp 让十位演奏者在三种规定速度下演奏两段需要反复换延音踏板的音乐。随速度加快，放踏板与再踩下往往稍早，动作间隔也较短，变化比例却小于相邻和弦时距的变化。",
        "两种简单做法都解释不完观察结果。固定延后若干毫秒，会忽略速度。固定在每拍的同一比例，又会把脚的动作跟着拍长等比拉伸。研究描述这两段里的协调方式，没有给所有速度开一个通用处方。"
      ],
      [
        "慢下来的位置可以在句子里面",
        "Repp 分析贝多芬 Op.31 第 3 首第三乐章的十九份演奏。句末拉长很突出，旋律或和声紧张的位置也有延展。句末的时间变化和句内伸缩可以分别观察。",
        "对读《Sincerely》I 末与 J 末。前者下方已休止，踏板记号仍延至上方接近收束。后者渐慢时低处还在接力，下一句立即回原速。若给两处套上相同的尾拍减速，后者的起拍可能被拖住。"
      ],
      [
        "把谱面、动作和声音分开记录",
        "延音线能证明同一个声部没有重新起音，踏板标记提示演奏动作。两者都不能单凭符号决定下一次和声出现时，旧低音还有多响。钢琴、房间与实际触键都会影响余音。",
        "本轮读的是实验报告与摘要，另用已有谱例定位问题。没有测量这些改编的真实手指或脚部动作，也没有把乐谱力度换算成录音分贝。"
      ]
    ],
    "refs": [
      [
        "Goebl · 旋律先响，手指就先落下了吗？（摘要）",
        "https://pubmed.ncbi.nlm.nih.gov/11508980/"
      ],
      [
        "Goebl 与 Parncutt · 声部响度与起音的听辨实验",
        "https://www.epos.uni-osnabrueck.de/books/k/klww003/pdfs/201_Goebl_Proc.pdf#page=1"
      ],
      [
        "Repp · 速度和换踏板的时机（摘要）",
        "https://pubmed.ncbi.nlm.nih.gov/9342960/"
      ],
      [
        "Repp · 贝多芬 Op.31 第三首小步舞曲的十九份演奏（摘要）",
        "https://pubmed.ncbi.nlm.nih.gov/2212286/"
      ]
    ]
  },
  "accent": {
    "title": "低音照常走，重音为什么会越走越偏？",
    "question": "伴奏需要变化时，该动拍子、动重音，还是只动两次重音之间的声音？",
    "sections": [
      [
        "两列脚步，先听间隔",
        "假定每拍四个等长的小格。一条线每四格发声，另一条也每四格发声，只是总比它晚一格。这是位置错开。若第二条线改为每三格发声，重合的位置会移动。由同一点出发，十二格后又能碰头。这是分组不同。",
        "Biamonte 还区分两种呈现方式。两种重音可以在同一刻分给两个声部，也可以前后接替。后者要靠听者记住上一句的拍法，光截取后半句很难说明冲突从何而来。"
      ],
      [
        "《One Last Kiss》的第四拍",
        "D 和 H 第一小节的前三拍，低八度按四格一组，右手短和弦按三格一组。走完十二格，到第四拍，两边又有机会同时落下。右手就在这里转为八度回答。",
        "先比较落点，再读空隙。D 把重音之间的时间留给休止。H 用短音穿过去。若只把十六分音符识别为速度更快，就会忽略两次相同的会合。"
      ],
      [
        "鼓组提供了三个容易混淆的选择",
        "Geary 把节奏变化分成几种情形。可以在一条原有节奏上多打几下，可以让某一层换一个基础律动，也可以让整组鼓听起来转入半速感。第三种情况不要求节拍器真的减速。",
        "换到钢琴上，先试着只读低音与中层重音。高处添短音后，它们仍会在原处碰面吗？若低音不变而中层的大重音间距加倍，就值得再听整句的步幅有没有变化。"
      ],
      [
        "怎样让下一拍比上一拍更有分量",
        "Smith 在电子舞曲的渐强里区分持续上升的音高、响度或音色变化，以及能清楚数拍的打击乐。临近落点，有些段落会撤掉大半层次，单留一个短促的提示。",
        "钢琴可以把这两项分开交给两手。上方不断升高，下方以熟悉的间隔起音。也可以在最后一次反复里先露出下一句的弱起。这里借用的是组织时间的办法，无法从这种相似性推断具体作品的创作来源。"
      ],
      [
        "删去一条线之前，先找它最后一次回答",
        "《One Last Kiss》I 末，左手反复出现的小弧线消失了，右手则用一串单音向上收尾。J 里低处大幅拉长，右手仍有足够清楚的八度节奏。《ninelie》旧稿第 40–41 小节则留下四次重音，穿插声部没有另一个清楚的落点。",
        "若希望突然齐奏，可以让上句最后一次穿插先收成明确的句尾。若希望热度延续，可以让最后一次回答越过小节线。两者先决定哪条节奏值得保留，再谈加多少音。"
      ]
    ],
    "refs": [
      [
        "Biamonte · 摇滚中的重音位移与分组冲突，§2–3",
        "https://www.mtosmt.org/issues/mto.14.20.2/mto.14.20.2.biamonte.html"
      ],
      [
        "Geary · 鼓组节奏的三种变化，§3.11",
        "https://mtosmt.org/issues/mto.24.30.2/mto.24.30.2.geary.pdf#page=17"
      ],
      [
        "Smith · 电子舞曲怎样积累动势，§3.9–3.12",
        "https://mtosmt.org/issues/mto.21.27.2/mto.21.27.2.smith.html"
      ]
    ]
  },
  "schubert": {
    "title": "多一条小节线，歌声在哪里换气？",
    "question": "舒伯特 D.899 第三首的两种拍号，怎样影响我们读旋律、中声部和低音？",
    "sections": [
      [
        "先解决两本书的分歧",
        "PTNA 的两篇解说把原来的降 G 大调、4/2 与初版的 G 大调、2/2 对照。Alfred 的导读也说初版把每小节分成两半，却写作 4/4。我查了奥地利国家图书馆藏的 1857 年 Haslinger 初版，馆藏号 SH.Schubert.334，第 3 张扫描图。Andante 下面上下两行都只有一个升号，C 中间有竖线，按 2/2 读。",
        "2/2 和 4/4 都能放下四个四分音符。只数一小节能装多少音，无法解决这个分歧。缩小看时，拍号的竖线很容易消失。"
      ],
      [
        "上、中、下三层的换音时机",
        "在这份初版里，第一小节上面是一个整小节的长音，下方的双音也保持整小节。中间的三连音从休止后开始。第二小节，上面和低音都分成两个二分音符，中间仍在原来的速度上流动。旋律的弧线越过第一条小节线。",
        "第一条小节线处确实有新起音，却还没有新的大句。左手中途再次起音时也要想清楚，旋律还需要多大空间。"
      ],
      [
        "把长短小节放回同一个时间尺度",
        "在这处开头，初版前两小节合计四个二分音符，正好是原拍号一个小节的容量。分组时可以同时数二分音符的拍和中层更细的三分。",
        "这里描述的是开头。用前两小节的比例直接换算全曲页码和小节号，可能把版本差异或不同的分段法也算进来。"
      ],
      [
        "中段换了语气，细分还在",
        "PTNA 提到中段转入降 E 小调，左手三连音变得迫切，中间的六连音仍贯穿。Bar-Elli 还特别指出第 10、18 小节，可以留心六个音里第四个音给出的另一层脉搏。这里沿用各解说的小节号。",
        "同一个音型能在上文衬托歌声，到中段又把低音的活动和歌声连在一起。要换伴奏时，我会先读出哪一层还能沿用原来的分拍。"
      ],
      [
        "保留没有核完的地方",
        "两份导读都把中段开头放在第 25 小节，Alfred 把再现写在第 55 小节，Bar-Elli 写在第 57 小节。差了两小节，显然不能只用整段小节数翻倍来解释。",
        "先核对低音颤音后的第一个主题片段，再找完整伴奏恢复的位置。后续逐页核查见手记 84–85。开头材料在第 55 小节重新成句，差数的来源还需底本佐证。"
      ]
    ],
    "refs": [
      [
        "奥地利国家图书馆 · 1857 年初版，查看第 3 张扫描图",
        "https://viewer.onb.ac.at/10004F9C"
      ],
      [
        "Schubert-digital · D 899 的作品目录和早期印本",
        "https://schubert-digital.at/W-00950.html"
      ],
      [
        "PTNA · D.899 第三首的两篇解说",
        "https://enc.piano.or.jp/musics/21487"
      ],
      [
        "Alfred · D.899 第三首的版本和声部说明",
        "https://content.alfred.com/catpages/00-44641.pdf#page=3"
      ],
      [
        "Gilead Bar-Elli · D.899 第三首的分拍与六连音",
        "https://openscholar.huji.ac.il/sites/default/files/gileadbar-elli/files/schubertimpromptus_1.pdf#page=4"
      ],
      [
        "Open Music Theory · 单拍子、通用拍号、二二拍与弱起",
        "https://viva.pressbooks.pub/openmusictheory/chapter/simple-meter-and-time-signatures/"
      ]
    ]
  },
  "join": {
    "title": "上一句落地时，下一句已经开始了吗？",
    "question": "把弱起、句尾重叠和伴奏停顿分开，才能决定过渡处究竟要不要加花。",
    "sections": [
      [
        "先分清起拍和落点",
        "弱起是朝下一拍或下一组强拍走去的音。新旋律完全可以在旧和弦还没结束时进入。乐句重叠要多一个条件，同一个事件在结构上既完成前一句，又开启后一句。残响相遇本身说明不了这件事。",
        "《Secret Base》F 第八小节末，弱起先响。第九小节才听见左手重新落下。用这两个时点解释接句已经够了，无须再假设一个共同的终止和弦。"
      ],
      [
        "莫扎特的相似小节为什么有两种听法",
        "在 K.279 开头，前两小节的材料又出现一次。Ito 认为第五小节有清楚的完全正格终止，却保留了第三小节的争议。第三小节也能被理解为一句内部的两组材料共享一个位置。",
        "先哼到第三小节停下，再把第五小节也接上。两次都可能有局部的到达感。分句还要问，前面有没有形成足够完整的陈述。"
      ],
      [
        "海顿第 32 小节，旧句的第四小节和新句的第一小节",
        "海顿第 104 交响曲第一乐章快板里，第 32 小节完成了第 16 小节开始的主部主题，也启动了过渡。Klorman 的例 10 把它解释为旧四小节组的第四小节，又是新组的第一小节。长时值、强奏、全奏和低声部反复一起提示了新开头。",
        "这是小节之间的强弱关系。第 32 小节自身的第一拍并没有移到第四拍。试把旧句补完再起新句，会多出一处停靠，也会改变后面几小节的重心。"
      ],
      [
        "同一个接头，术语可以不同",
        "Puget Sound 教材用 elision 指两句共用末首小节。Ito 分得更细。共享事件若在音区、配器和力度上都适合两边，他称 overlap。和声说得通，声音却明显偏向新句时，他称 elision。海顿的例子正适合比较这两种用法。",
        "我在改编笔记里会写清哪一拍、哪个声部结束，又是谁换了语气。这样即使换一本教材，音乐事件仍能对上。"
      ],
      [
        "伴奏突然停，句法也可以很清楚",
        "Temperley 分析 Heart 的《Barracuda》时指出，器乐在第 36 小节强拍短促落下，余下空间由歌声继续。下一小节主和弦到来，歌声收尾，器乐同时开启新段。前面的停顿使这个共用的强拍更突出。",
        "若改编保留这种效果，先试着让钢琴的歌唱声部独自穿过那段空隙。填满它可能会抹去句尾和下一次合奏之间的距离。"
      ]
    ],
    "refs": [
      [
        "Open Music Theory · 单拍子、通用拍号、二二拍与弱起",
        "https://viva.pressbooks.pub/openmusictheory/chapter/simple-meter-and-time-signatures/"
      ],
      [
        "Puget Sound · 句尾与句首重合的定义",
        "https://musictheory.pugetsound.edu/mt21c/Elision.html"
      ],
      [
        "John Paul Ito · 乐句重叠与省略，莫扎特 K.279",
        "https://www.andrew.cmu.edu/user/johnito/music_theory/Form/Form2ExtElsn/Form2NotesHMpt1.pdf#page=1"
      ],
      [
        "Edward Klorman · 海顿第 104 交响曲的第 32 小节，例 10",
        "https://mozartsmusicoffriends.com/wp-content/uploads/2025/07/Notes-on-Metrical-Theory.pdf#page=20"
      ],
      [
        "David Temperley · 摇滚歌曲的停顿与段落重叠，第 4 节",
        "https://mtosmt.org/issues/mto.11.17.1/mto.11.17.1.temperley.html"
      ]
    ]
  },
  "resonance": {
    "title": "踩下踏板，哪一部分声音延长了？",
    "question": "同一个低音，为什么整音的衰减时间变短了，基频分量却维持得更久？",
    "sections": [
      [
        "先弄清实验怎样计时",
        "Lehtonen 等人在一台 Yamaha 音乐会三角琴上比较有、无延音踏板的单音。论文表 II 看整个信号，表 III 只看基频分量。研究者用前六秒的对数包络拟合斜率，再估计下降 60 dB 所需的时间，记作 T60。",
        "读到 15 秒时，先确认这个数由哪条曲线推得。它不能直接当作听众还能分辨这条声部的秒数，也不表示脚刚刚抬起。"
      ],
      [
        "最值得看的反例是 C2",
        "不踩到踩下，表 II 中 C2 的整体 T60 从 20.3 秒变为 18.1 秒。表 III 同一个低音的基频分量从 9.3 秒变为 14.8 秒。分析整音和其中一个分量，甚至会得到方向相反的变化。",
        "低音的基频、高次分音、其他弦的共鸣可以有不同的变化。仅凭低频里还有能量，很难说明左手旋律仍然清楚。"
      ],
      [
        "移到中音和高音再比",
        "同一实验表 II 的 C4 从 9.5 秒变为 15.3 秒，C6 两次都约 12 秒。琴弦彼此激发还会影响拍频和衰减形状。这几组单音来自特定的琴、力度和录音条件。",
        "若结尾从中音换到很高的音区，我会回头检查它和内声的距离。不能为所有音区套用同一个延长比例，更不能从这里反推某场演出的换踏板时刻。"
      ],
      [
        "半踏板会改变衰减的过程",
        "另一项部分踩踏的研究区分三个时段。起初琴弦自由振动，随后制音器接触琴弦，振幅下降较快，音色也发生变化。最后琴弦仍可在较小振幅下继续振动，衰减放慢。",
        "这项研究讨论制音器与琴弦的距离。旧稿 MIDI 只有开和关两种控制状态，不能把其中的力度数值当成半踏板的实际深度。"
      ],
      [
        "抬脚后的余响另查",
        "一首曲子里，某音松键以后，踏板可能还在，抬脚时，另一只手也可能仍按着键。旧稿回放程序在延音结束后还有按音高设置的释放包络，混音里也有延迟反射。",
        "读谱看时值，读 MIDI 看松键与控制器，读录音要记下所选频段和时间。只有把它们对到一起，才知道哪里还能听见新起音，哪里只剩先前的声音。"
      ]
    ],
    "refs": [
      [
        "Lehtonen 等 · 延音踏板和钢琴声音的衰减，表 II、III",
        "https://aaltodoc.aalto.fi/server/api/core/bitstreams/45796fb4-439f-4994-9353-c554f63d304c/content#page=2"
      ],
      [
        "Aalto 声学组 · 合成踏板与真实踏板的对照说明",
        "https://research.spa.aalto.fi/publications/papers/jasa-piano-pedal/"
      ],
      [
        "Lehtonen、Askenfelt 与 Välimäki · 部分踏板下的三个阶段",
        "https://pubmed.ncbi.nlm.nih.gov/19640015/"
      ],
      [
        "Aalto 声学组 · 半踏板实验，六个单音的对照说明",
        "https://research.spa.aalto.fi/publications/papers/jasael-part-pedaling/"
      ],
      [
        "MIDI Association · 控制器 64 的开关值",
        "https://midi.org/midi-1-0-control-change-messages"
      ]
    ]
  },
  "relay": {
    "title": "把两份旧稿的休止对到录音里",
    "question": "左手休止，右手接话。怎样分清一次新起音、踏板延音和录音里的尾响？",
    "sections": [
      [
        "先把谱面和演奏对时",
        "两版 MIDI 每个四分音符有 480 格。把每次速度变化之间的格数按当时速度换成秒，再相加。两轨写了相同的延音踏板事件，合并计一次。控制器 64 的值从开变关时，检查哪些键已经松开、哪些还在按住。",
        "原谱写的是演奏分工。这里只讨论两份旧稿的回放实现。两份 MIDI 的踏板分别用 98 和 102 表示开，0 表示关。这两个开启值不能说明演奏人踩到了多深。"
      ],
      [
        "《ninelie》先交给右手，再换踏板",
        "第 34 小节以自身开头为零。左手约 1.881 秒结束按键，约 1.897 秒右手在第三拍末补进一个音。2.039 秒左右踏板放开，右手这时还按着键。到 2.069 秒开始的一拍里，右手连续八次起音，下一小节两手在 ff 会合。",
        "若把装饰理解为第四拍才突然开始，会漏掉第三拍末的接话。第 35 小节不在试听剪辑内，衔接依据来自全稿。"
      ],
      [
        "《きゅうくらりん》只有一个新起音",
        "第 186 小节，左手松开最后的和弦，约 5 毫秒后右手落下。又经过约 76 毫秒才抬踏板。这一次到小节线前右手都没有再起音。第 187 小节转到 p，又出现上、下两层。",
        "两份旧稿都有右手接话、左手停弹和踏板稍晚放开。一个用接下来的一拍加速，一个把位置留给衰减。毫秒数帮助辨认先后，不能据此断言听者分得出 5 毫秒。"
      ],
      [
        "频段里少了什么",
        "用两份未剪辑的 32 kHz 双声道 WAV，以各自这次抬踏板为零点。比较之前 100 毫秒与之后第 120–220 毫秒。Arc 在 170–320 Hz 下降约 12 dB，20 Hz 至 16 kHz 合计反而上升约 2.4 dB。Piano 12 在 65–245 Hz 下降约 16 dB，宽频合计也下降约 12 dB。",
        "频段按各自左手低处音高选取。每声道加能量归一化的 Hann 窗，取单边频谱分段平方和，再平均两声道功率。换成 80 或 120 毫秒窗，变化方向不变。两手的能量会混在一起，不能把这些数字当作左手独奏音量。"
      ],
      [
        "斜线装饰音借了谁的时间",
        "第 152 小节上谱表后两拍休止，下谱表第四拍也休止。第 153 小节开头的两个装饰音在原 MIDI 中提前了 104 和 52 格。按当时速度折算，离正拍还剩约 59 和 30 毫秒。第 152 小节的最后一次踏板放开则在正拍前约 120 毫秒。",
        "MusicXML 把斜线、向前借时和向后借时分开记录。这两音只写了斜线。换播放软件时，装饰音未必出现在同一个时刻。要讨论空隙的长度，记得注明听的是哪次演奏。"
      ]
    ],
    "refs": [
      [
        "W3C MusicXML 4.0 · 装饰音的记谱与演奏取时",
        "https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/grace/"
      ],
      [
        "MIDI Association · 控制器 64 的开关值",
        "https://midi.org/midi-1-0-control-change-messages"
      ],
      [
        "Lehtonen 等 · 延音踏板和钢琴声音的衰减，表 II、III",
        "https://aaltodoc.aalto.fi/server/api/core/bitstreams/45796fb4-439f-4994-9353-c554f63d304c/content#page=2"
      ]
    ]
  },
  "hands": {
    "title": "让哪只手多弹一个音？",
    "question": "贝多芬《暴风雨》的五种分手法，怎样在长低音、半音邻音和中层三连音之间取舍？",
    "sections": [
      [
        "第 21–28 小节，手一离开，谁来按住低音",
        "据 Michael Clark 对第一乐章的版本比较，中间反复三连音，旋律在上下两端轮流出现。上面开口时低音仍须延长。第 22 小节，照原分配转交三连音，左手得赶一次跳跃。Schnabel 在这一段保留原来的分配。",
        "用两只手演三层，难处可能只有一瞬间。先圈出长低音还没结束、上方已经要弹、中层又不能停的那一拍。"
      ],
      [
        "低音交给手、脚，或把换手稍微推后",
        "Lebert 让左手越过右手，踏板保住低音，但第 22–24 和 26–28 小节的半音邻音有混在一起的风险。Moszkowski 让右手在弹三连音时也接住长低音。Klindworth 和 Casella 则把中声部交接推迟一个三连音单位。",
        "三种处理分别改变了制音、手内分工和跳跃时间。若上方邻音需要分明，我会先查另两种。偏爱连续的和声余响时，长踏板也有它的理由。"
      ],
      [
        "第 29–37 小节，重复音是交接留下的痕迹",
        "这里的三连音几乎每小节就要换手。Lebert 和 Casella 都让右手保持中层、左手跨过去弹重音。前者保留原先交接处的同音反复，后者改动了那些音，消去重复。",
        "把音交给另一只手与修改音符是两项独立决定。若去掉重复，听者会不会也失去原来的语气？在自己的改编里，应当单独说明这一步。"
      ],
      [
        "第 38–40 小节，高潮还有另一条路",
        "到 ff，四位编者选择左手跨上去弹突强，踏板留住低处。Klindworth 让右手弹突强，只把中声部里的一个音移给左手。指法的分歧集中在很短的一处。",
        "把中层的一个音移开，有时足以给上方腾出重音。若十度需要滚奏，也要查滚到最高音的时候，另一只手是否已经开始下一句。"
      ],
      [
        "李斯特的两种要求",
        "Clark 转引 Göllerich 的课堂笔记。《叹息》第 29 小节，李斯特建议双手分担八度，让快速旋转的动作更充分。《弄臣》改编开头第 1–6 小节也提议分手，这次是为了清楚的断奏。",
        "另看 PTNA 刊登的演奏者方案。《叹息》第四小节让左手少接一颗伴奏音，第 13–21 小节又让右手独自负责旋律中的分解八度。课堂记录和后人的个人选法，回答的是不同问题。"
      ]
    ],
    "refs": [
      [
        "Michael Clark · 双手分配史，正文第 57–58 页与第 92–95 页",
        "https://repository.rice.edu/bitstreams/1ffdcdbd-d77e-4a70-a81e-b078f39fa31c/download#page=65"
      ],
      [
        "PTNA · 李斯特《叹息》个人指法，第 4 和 13–21 小节",
        "https://enc.piano.or.jp/en/musics/23714"
      ]
    ]
  },
  "motion-line": {
    "title": "手在伸展，乐句也在变长吗？",
    "question": "肖邦的外声部与塔尔贝格的中声部，分别怎样从快速伴奏里显现？",
    "sections": [
      [
        "先找音群里负责唱歌的那一边",
        "Montague 对肖邦 Op.25 第 1 首的分析从右手第五指的伸展开始。第二小节，高音从前一个分解和弦的顶端继续往外走，再回到原位。手的其余部分也随着高音调整。",
        "把每个音群的最高音连成一条线，再单看次高音。能先听见两个层次渐渐拉开，又合在一起，比给每组都加一个相同的重音更有用。"
      ],
      [
        "第六小节的高点还不是最后一次",
        "在这份分析里，第六小节抵达局部高点，第七、八小节迅速回落。前四十小节可以从手的伸展和回收读出四段起落。到第三十四小节，高声部升到重要高点，紧接着靠近它的另一层也到了此前未到的高度。",
        "高潮可以从两个接连发生的变化中长出来。高声部先走远，伴奏的上缘随后追上。写回落时，还要留意它有没有给下一次移动留下时间。"
      ],
      [
        "塔尔贝格把歌声放在中间",
        "Paul Wee 的唱片说明讨论了一类三手效果。旋律在中间由两手分担，踏板帮助连接，低处和高处继续弹奏其他材料。罗西尼《摩西》主题幻想曲的高潮和《歌唱的艺术》里的歌剧选段都可用这个问题来读。",
        "若只抽出每一组的最高音，在这里可能抽到一条漂亮的装饰线。判断中心声部需要看重音、句尾、回归时的轮廓和低音对它的支持。"
      ],
      [
        "跨手、三行谱和三手效果",
        "跨手描述手的位置，三行谱是记谱选择，三手效果描述同时追踪几层声音产生的错觉。一处左右手轮流接管的旋律，若周围没有其他持续运动，听来仍可能只是一条线。",
        "《This game》P 段先让快线下方的声部唱，再把长短时值分给不同的手。比较时先保留歌声，再把另外两层放回来。这里借用同一组读谱问题，不推断作品之间的直接影响。"
      ]
    ],
    "refs": [
      [
        "Montague · 肖邦 Op.25 第 1 首的手部动作和旋律高点",
        "https://www.mtosmt.org/issues/mto.12.18.4/mto.12.18.4.montague.php"
      ],
      [
        "Paul Wee · 塔尔贝格《歌唱的艺术》与三手效果",
        "https://www.eclassical.com/shop/17115/art53/5059553-8cb996-BIS-2515-booklet.pdf#page=8"
      ],
      [
        "Michael Clark · 双手分配史，正文第 57–58 页与第 92–95 页",
        "https://repository.rice.edu/bitstreams/1ffdcdbd-d77e-4a70-a81e-b078f39fa31c/download#page=65"
      ]
    ]
  },
  "schubert-return": {
    "title": "舒伯特的主题在哪一小节回来？",
    "question": "两篇分析给出 55 和 57。暂时遮住小节号，只看低音颤音、停顿和旋律，能不能在纸上重找一次？",
    "sections": [
      [
        "第一步，先给印本编一个能复查的号",
        "打开奥地利国家图书馆的 1857 年 G 大调初版。从 Scan 3 的第一个完整小节记作短 1。这里用短、长区别两种小节的容量。原调降 G 大调的 4/2 一小节有四个二分音符，初版 2/2 每小节有两个。下文的长小节号都是按这个比例推算，再跟解说核对。",
        "譬如长 25 从短 49 开始，在短 50 结束。要找到第 n 个长小节的起点，找第 2n−1 个短小节。只把数字乘二，会落到同一小节的后半。"
      ],
      [
        "第二步，按行数，别按页猜",
        "Scan 3 五行，每行三小节，合计 15。Scan 4 到 10 各有五行，每行四小节。各页首小节依次为短 16、36、56、76、96、116、136。Scan 5 第四行第二格就是短 49，低处开始有急促的回答。两份导读都把中段放在长 25。",
        "第一页留下的奇数很要紧。从 Scan 4 起，每一行的第一格都是长小节的后半。翻页时，旋律常已经走了一半。"
      ],
      [
        "第三步，找低音停下来的一刻",
        "看 Scan 8 第三行。第三格短 106 的低处有颤音，正是 PTNA 所说的长 53 后半。第四行第一格短 108 上下都有延长记号。紧接的第二格短 109，长音、低处持续的双音和稍后进入的中层重新组成开头的样子。再用第三格的两次换音核对开头第二小节。",
        "我的定位是长 55。长 57 对应短 113，已到第五行第二格，先前起头的歌声还在继续。这里判断的是开头材料第一次重新成句的位置。"
      ],
      [
        "第四步，尾声的两个说法也差了两小节",
        "Alfred 把尾声写在长 74，落在 Scan 10 第三行最后一格。Bar-Elli 写长 76，对应第四行最后一格。夹在两者之间的短 150 又有低音颤音。往后看第五行，旋律和细密的伴奏一度分处上下两行，伴奏移到了下方。",
        "两位作者标的再现和收尾都相差两小节，标的中段开头却相同。不能用全曲拍号不同解释这个差数。我尚未核到两人各自使用的底本，也没有证据说他们有意把同一处听成两种曲式。"
      ],
      [
        "回到写作，怎样让人认出回归？",
        "颤音之后还有收束与停顿。若从颤音直接跳到回归，就少了一段听觉准备。反过来，主题开始的时候，开头的低音与中层已经一起回来，听者不必等整句唱完才找到方向。",
        "回看过渡生硬的段落，我会先写下旧句最后还在动的声部，再写新句最早能被认出的两个特征。两边隔着的是休止、接力还是重叠，值得单独作一次选择。"
      ]
    ],
    "refs": [
      [
        "奥地利国家图书馆 · Haslinger 初版，重点看 Scan 3、5、8、10",
        "https://viewer.onb.ac.at/10004F9C"
      ],
      [
        "PTNA · 舒伯特 D.899 第三首，两篇日文解说",
        "https://enc.piano.or.jp/musics/21487"
      ],
      [
        "Alfred · D.899 第三首的版本和声部说明",
        "https://content.alfred.com/catpages/00-44641.pdf#page=3"
      ],
      [
        "Gilead Bar-Elli · D.899 第三首的分拍与六连音",
        "https://openscholar.huji.ac.il/sites/default/files/gileadbar-elli/files/schubertimpromptus_1.pdf#page=4"
      ]
    ]
  },
  "shared-key": {
    "title": "两条线碰上同一个琴键",
    "question": "巴赫让短音穿过长音，肖邦有时让这个音再响一次，有时让它留着。判断从哪里开始？",
    "sections": [
      [
        "巴赫，第 8 小节的第二拍",
        "柏林馆藏 Mus.ms. Bach P 610，第 50 张扫描图。BWV 796 第一行五小节，第二行第三格看上面的两条线。上声部接连向下，中声部先停住。上声部的第三个八分音符落到中声部正占用的键上。下一小节，同样的相遇向下移一级。低声部的十六分音符一直在走。",
        "看不清手稿时，先数每行的低音分组，再找上方空心符头和下一个带符杠的同音。不要靠现代谱的高音谱号习惯去猜老谱表里的音名。"
      ],
      [
        "一个键无法独立控制两次收音",
        "如果要交代上声部的每一步，可以在相遇前让琴键回升到能再击弦的位置，借短音那一次落键续住中声，再按中声原有的去向松开。上声部后一个音进来时，共用的音还可以留着。",
        "若短音一过就松，会提早截断中声。若为补回长音再敲一次，又会添一个谱外重音。这是演奏选择的比较。巴赫的手稿没有规定现代钢琴该怎样复位或踩踏板。"
      ],
      [
        "肖邦的两道弧线",
        "《第一谐谑曲》Op.20 第 29–33 小节，四次弱起双音都朝有重音的正拍走。国家版编者因此把第 31–32 小节之间同音的弧线倾向读成动机连线，建议重弹。少掉这次起音，就有一组失去了本该回答弱起的重拍。",
        "普通的同音延音线仍只要求一次发声。这一例有文本解释的分歧，编者借邻近三组相同的动作判断它。"
      ],
      [
        "同样是第二条线，玛祖卡却可以留住",
        "Op.56 No.2 第 16–17 小节及相似处，另一个声部也需要那个 G。若各条线都按自己的节奏发声，会产生重弹。编者更看重隔几小节便出现的带重音长音，主文本建议一直留着。另一个方案只在第 21、73、81 小节重弹，也容许每处都重弹。",
        "我会先把整段里这些长音连起来听。把它当成远处定期响起的钟声，长音的衰减就重要。若想突出伴奏每次回答的节奏，选择可能不同。比喻是我的读法。"
      ],
      [
        "无声接手，换掉的只有手指",
        "《第三奏鸣曲》Op.58 第一乐章第 103 小节，编者建议右手先弹开头的琶音和弦，左手再无声接下其中较低的两个音。手小可以只接最低音，手大也可以一开始就由左手弹那两个音。第 69 小节的额外弧线则还有另一种解释，可能是把整个和弦铺开。",
        "先看下一次需要新的音头在哪里。无声接手要保留原有衰减，重弹会重新激起琴弦。踏板有时能延续余响，但它也会留下当时其他音的声音。三种做法各有代价。"
      ]
    ],
    "refs": [
      [
        "柏林国家图书馆 · 巴赫 1723 年手稿，BWV 796，第 50 张扫描图",
        "https://digital.staatsbibliothek-berlin.de/werkansicht?PPN=PPN816856265&PHYSID=PHYS_0050&DMDID=DMDLOG_0025"
      ],
      [
        "Bar-Elli · 巴赫三部创意曲，第十首的主题进入",
        "https://gileadbarelli.huji.ac.il/sites/default/files/gileadbar-elli/files/bach-sinfonias_1.pdf"
      ],
      [
        "Music Stack Exchange · BWV 796 第 8–9 小节的演奏讨论",
        "https://music.stackexchange.com/questions/108631/how-does-one-maintain-voice-integrity-when-longer-and-shorter-notes-of-the-same"
      ],
      [
        "肖邦国家版 · 谐谑曲 Op.20 第 29–33 小节的连线",
        "https://www.chopin-nationaledition.com/wp-content/uploads/2024/05/comment-Scherzos_11-2023.pdf"
      ],
      [
        "肖邦国家版 · 玛祖卡 Op.56 No.2 第 16–17 小节及相似处",
        "https://www.chopin-nationaledition.com/wp-content/uploads/2015/03/mazurkas-commentaries.pdf"
      ],
      [
        "肖邦国家版 · 奏鸣曲演奏说明，Op.58 第一乐章第 63–103 小节",
        "https://www.chopin-nationaledition.com/wp-content/uploads/2013/05/sonatas_commentaries.pdf"
      ],
      [
        "Michael Clark · 双手分配史，正文第 57–58 页与第 92–95 页",
        "https://repository.rice.edu/bitstreams/1ffdcdbd-d77e-4a70-a81e-b078f39fa31c/download#page=65"
      ]
    ]
  },
  "nocturne-bass": {
    "title": "左手的新伴奏，原来是右手唱过的一句",
    "question": "肖邦《B 大调夜曲》Op.62 No.1，从第 5 小节到第 67 小节，哪些材料换了角色？",
    "sections": [
      [
        "第 5、17、21 小节，听两条来路",
        "依照 Yun Tang 第三章的分析，第 5 小节旋律中反复的升 F，到了第 21 小节附近化成左手切分的反复音。右手在这里绕着骨干音打转，那些短小的环绕早在第 17 小节就露过面。",
        "如果只把第 21 小节标成旋律加伴奏，就看不见前面两句各留下了什么。与其记住一套指型，我更想记住一条人声的咬字怎样变成另一只手的节奏。"
      ],
      [
        "第 37–44 小节，先把左手分开读",
        "上面把时值拉长，用跳进和八度移位改变旋律的空间。下面延续先前的切分，反复和弦插在单音低音之间。顺着最低音读一遍，再按和弦的节奏读一遍，两个层次走的路不一样。",
        "左手可以一面维持和弦回答的习惯，一面用最低音决定方向。若每次为了换低音连回答的节奏也一起改变，听者会少一条认路的线索。"
      ],
      [
        "第 44–45 小节，两条线给出不同的答案",
        "在降 A 大调，前面的属七和弦使人期待落回主和弦。和弦的七音降 D 如期向下解决到 C，低音降 E 却上行半音到 E。一个局部的期待得到了满足，整个乐句仍须往前走。",
        "要把副歌多留一句，可以先问哪个音必须兑现上文的期待，哪个音可以带着整句转弯。这比在最后一拍随手塞进一串经过音更能解释下一句为什么出现。"
      ],
      [
        "第 45–53 小节，三条线各负一件事",
        "每隔两小节看一次。上方到第 49 小节升至高点，低音也往上，旋律下面另有一条半音下行线。左手切分仍在，右手换成更短的时值，和声也由每小节约换一次加快到两次。第 52 小节末的增六和弦把音乐推向第 53 小节的属七和弦。",
        "旋律从第 49 小节回落，渐弱跟了一段，到第 52 小节末又转向渐强。高音已经越过峰顶，和声还在向下句用力。单靠最高音画整段力度线，会错过第二次推动。"
      ],
      [
        "第 62–68 小节，把不稳定的东西逐一安顿好",
        "左手从切分转成均匀的八分音符，低音停靠在降 E。第 67 小节右手接过这个音，回到 B 大调时可以把它理解成升 D。同一琴键从降 A 大调的属音变成 B 大调的三级音。下一句的颤音因而有了来处。",
        "拿《Only my railgun》的双音伴奏作对照。若我想让惯常的节奏退出，一种可能是让低音先停稳，把其中一个音交给上方，再放开伴奏的切分。此处只提出改编思路，未作试写。"
      ]
    ],
    "refs": [
      [
        "Yun Tang · 肖邦两首夜曲的分析与演奏，第三章及谱例 3.6–3.12",
        "https://d1rbsgppyrdqq4.cloudfront.net/s3fs-public/c7/Tang_asu_0010E_22793.pdf"
      ]
    ]
  },
  "nocturne-flight": {
    "title": "华彩飞到高处，歌声的下一步在哪里？",
    "question": "接着读 Op.62 No.1 的第 68–94 小节。如果把所有装饰都收起来，能不能解释它为何在这里飞起来，又为何这样落下？",
    "sections": [
      [
        "第 68–73 小节，两种很不同的花",
        "旋律在颤音中回来。Tang 把第 71 小节的华彩看成两颗相邻旋律音之间的一条弧线。先沿音阶一下打开高音区，再用分解和弦回到下一颗旋律音。第 73 小节换成上、下邻音环绕下行的歌声，装饰沿着旋律一步步移动。",
        "我会把这两处分别想成一口很长的气和一连串细小的咬字。第一种需要回到一个明确的落点，第二种每走一步都得让人还能听出歌声往下。"
      ],
      [
        "第 74–75 小节，和弦里谁在移动？",
        "看 Tang 表 3.4。前一和弦 B7 有 B、升 D、升 F、A，后一和弦 D7 在这里排成 C、D、升 F、A。上方两个音留住，下面的 B 升到 C，升 D 降到 D。原来可以去 E 的属七和弦因此转去另一个方向。",
        "两个半音相向而行，把下方的大三度压成大二度。只看和弦根音相隔小三度，容易错过手指下这点距离。即使主旋律继续反复同一音，内部的两次移动也能让等待变得迫切。"
      ],
      [
        "第 76–81 小节，记得两件旧事",
        "新段接着上句的升 F，带回开头的对位和中段的模进。四声部下行后，另一组模进先从两声部开始，第三次再让左手两条线一起加入。到第 80 小节力度已往回收，下一小节才落稳。",
        "只看两端，会以为作者把高潮持续写厚。中间先退回两条线，第三次才有另一对声音可加入。决定增厚时，还要能说出新来的声音以前在哪里出现过。"
      ],
      [
        "第 81–94 小节，曾经插进来的话成了尾声",
        "第 21 小节附近曾经打断主线的短音群，在尾声里接着发展。第 81–84 小节先下行、上浮，再分解回落。第 85–88 小节轮廓相近，调式色彩却变了。低音 B 一直给这两次变化提供参照。",
        "对一段已经有记忆点的华彩，我会试着追问它在弱处能否成立。若主要价值是那条弧线和它牵出的和声，第二次完全可以收小，在另一处发挥作用。"
      ],
      [
        "同一页谱也容得下不同的重心",
        "据 Tang 对两份演奏的比较，第 77–79 小节鲁宾斯坦让两条线较为平衡，阿什肯纳齐偏向上声。后者进入尾声的第一句仍很有分量，下一句才把声音明显收远。这里引用的是论文的听辨记录。",
        "若根据印刷的弱记号推断两位演奏者都在第 81 小节骤然撤走，结论就过头了。这轮没有调取录音独立核听。"
      ]
    ],
    "refs": [
      [
        "Yun Tang · 肖邦两首夜曲的分析与演奏，第三章及谱例 3.6–3.12",
        "https://d1rbsgppyrdqq4.cloudfront.net/s3fs-public/c7/Tang_asu_0010E_22793.pdf"
      ],
      [
        "Goebl 与 Parncutt · Asynchrony versus Intensity，实验 I–III",
        "https://www.ofai.at/papers/oefai-tr-2003-11.pdf"
      ]
    ]
  },
  "inside-entry": {
    "title": "听见和弦变厚，能跟上新来的那条线吗？",
    "question": "把数声部、跟一条旋律和听出错音这三个问题分开，重新看内声怎样进入。",
    "sections": [
      [
        "管风琴实验究竟问了什么",
        "Huron 让六人听巴赫 BWV 552 的赋格，其中五人有专业音乐背景。他们要用按键报告听到的声部数，发现变化就换键。研究选择管风琴，是为了让声音持续。会自然衰减的钢琴和羽管键琴在选材时就被排除了。",
        "这和辨认一段钢琴里谁在唱有距离。有人可能一直跟得上一个重要的低声部，却说不准同时还有多少条伴奏。"
      ],
      [
        "第 84 小节，连实验者也保留了两种答案",
        "BWV 552 的赋格有一处两声部互相应答，中间有短休，又略有重叠。同一位参与者第一遍从头到尾报两条线，第二遍试图在一条和两条之间来回换。Huron 在图 1 旁说，两种反应都说得通。",
        "一种读法数这一刻有几个声音响着，另一种数这一整句里有几个人对话。若回答迟迟不出现，我会追问上一句有没有把它的节奏留在耳边。"
      ],
      [
        "表 1 和表 2 要一起读",
        "六人都参加了实验。唯一未受音乐训练的参与者只认对三处进入，作者汇总声部进出时只计入另外五人。对这些参与者，正确认出内声进入时，平均约 2.30 秒才报出。按织体层数加权的外声进入约为 1.03 秒。把各次试听的回答合起来，内声的 45 次机会中有 25 次未被正确识别，外声的 225 次机会中有 73 次未被正确识别。反应时间没有包含那些没认出的进入。",
        "一次回答要经过听见变化、判断数量、再按键。不能据此规定内声得提前两秒。作者还提醒，管风琴脚键盘的音色、音域与音量可能帮助听者认出低声部。"
      ],
      [
        "把听者的困难和作曲家的选择分开",
        "Huron 与 Fantini 又统计了 75 首巴赫赋格。三声部、四声部织体里，没有显著证据显示巴赫回避内声进入。到了五声部，才观察到这种倾向。",
        "写到第四条线就该停的说法站不住。倘若要听者辨认一个新主题，我愿意多给它一点独处的空间。若它的作用是改变和声的明暗，融进周围也可能正合适。"
      ],
      [
        "能察觉异常，也可能没跟住声部",
        "Bigand 等人的第一项实验让 24 人在两首熟悉的曲调里找错。单独呈现很容易，两曲同时进行时，受过训练的一组也会漏听，还可能在两条线碰出不协和时误报。另一项研究里，Fujioka 等人把两条旋律调换高低，发现高声部的音高变化引起较强的脑磁反应。",
        "后一个实验说明声部位置会影响某种反应，前一个实验则提醒我，听见不协调和说出哪条线走错是两个问题。这些结果也不能直接诊断某一份钢琴稿存在声学遮蔽。"
      ],
      [
        "回到试听室的《ninelie》",
        "Arc 第 31、32 小节是试听片段的第三、四小节。按旧稿核对，左手最高音的四次起音位置没变。前一小节右手四次在上方八度与它相遇，下一小节右手避开这四处。听者有机会先认出一条轮廓，再从音群之间继续寻找它。",
        "先不看谱听两小节，事后只说哪条线像同一个人继续唱。再看谱追四处落键。要是只有第二遍才认出来，先保留这个差别，不把看懂后的感受改写成首听。"
      ]
    ],
    "refs": [
      [
        "David Huron · 同类音色下数声部，实验方法及表 1、2",
        "https://citeseerx.ist.psu.edu/document?doi=5b0c2341019080ee53b374420503444e16a7b24a&repid=rep1&type=pdf"
      ],
      [
        "Huron 与 Fantini · 75 首巴赫赋格中的内声进入",
        "https://www.researchgate.net/publication/268255002_The_Avoidance_of_Inner-Voice_Entries_Perceptual_Evidence_and_Musical_Practice_Authors"
      ],
      [
        "Bigand、McAdams 与 Forêt · 同时辨认两首熟悉旋律里的错音",
        "https://lead.ube.fr/wp-content/uploads/2023/09/000091-divided-attention-in-music.pdf"
      ],
      [
        "Fujioka 等 · 两条同时演奏的旋律与音高变化（摘要）",
        "https://pubmed.ncbi.nlm.nih.gov/16269098/"
      ],
      [
        "Huron · Tone and Voice，音高邻近、遮蔽与同步起音",
        "https://www.musanim.com/articles/Huron.ToneAndVoice.2001.pdf"
      ]
    ]
  },
  "bass-time": {
    "title": "低音抢拍和高音迟到，听起来差在哪里？",
    "question": "回看《Only my railgun》的左手，为什么不能从一项跟拍实验直接推出伴奏的力度和时差？",
    "sections": [
      [
        "两个原因产生同一对声音",
        "设想心里已经有了稳定的拍子。低音准时，高音稍迟，两音的顺序是低在前。低音抢先，高音准时，顺序仍是低在前。只截取两音之间那点空隙，没有上下文就很难分清谁偏了。",
        "比较录音要保留前后几拍。若乐谱本来就把双音写在弱位并让它跨过强拍，这个切分首先属于作曲。演奏者是否还在它的基础上略作移动，是另一层判断。"
      ],
      [
        "为什么早到和迟到要一起试",
        "Hove 等人让两组等时的高低音同时响，偶尔有一个提前 50 毫秒。低音提早时，脑电反应较大，跟拍也受它影响较多。只比较两种提前，改变了两件事，既换了哪一声偏离，也换了哪一声在前。",
        "对开头那两种听法，实验还少一种条件。如果低音无论早晚都有优势，低音迟到也应比高音迟到更醒目。"
      ],
      [
        "补上迟到的条件，解释改变了",
        "Wojtczak、Mehta 与 Oxenham 在提前条件下观察到相似结果。加入迟到的情况后，高音迟到引起的脑电反应更大。两组较明显的变化都有低音在前。单独给一条音列时，高低音的节奏辨别阈限没有显出同样的优势。",
        "研究还改变了两个声音的频谱重叠程度。那种不对称并未出现在所有条件里。钢琴有复杂的泛音、衰减与踏板共鸣，50 毫秒只是实验设置，不能当成把左手一律前移的处方。"
      ],
      [
        "音色会帮忙到哪一步",
        "Krumhansl 与 Iverson 分开测试给单音分类和在音列中记住指定位置的声音。单音分类里，音色和音高能互相干扰。换成先后出现的音列，改变周围声音的音色未必影响目标音高的辨认。Disbergen 等人还比较了同一声部内部与跨声部的三连音识别。",
        "后者第二项实验有整体的音色距离效应，分到各注意条件内却没有检出相同的差异。音色、音域、节奏和注意对象若一起换了，就不宜只挑一个解释首听结果。"
      ],
      [
        "回到第 9 小节的第一个双音",
        "《Only my railgun》这处双音在第二拍前一个十六分音符进入，连过第二拍。先听低八度确定的拍子，再听双音提早进入留下的空隙。到第二拍后半，双音重新落下。这三个位置已经构成一组期待和回答。",
        "要检验左手是否抢戏，我会先听右手短休之后重新进入时，能不能自然接回原句。若问题只在那一次回来，先查相邻的声部间距、起音和余响，不必整段加重低音。"
      ]
    ],
    "refs": [
      [
        "Hove 等 · 高低声部的时间偏差与跟拍（摘要）",
        "https://pubmed.ncbi.nlm.nih.gov/24982142/"
      ],
      [
        "Wojtczak、Mehta 与 Oxenham · 高低音的时间判断与同步感",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC5293018/"
      ],
      [
        "Krumhansl 与 Iverson · 单音和音列中的音高、音色辨认",
        "https://www.brainmusic.org/EducationalActivities/Krumhansl_pitchtimbre1992.pdf"
      ],
      [
        "Disbergen 等 · 追踪单线与跨声部节奏的两项实验",
        "https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2018.00121/full"
      ],
      [
        "Goebl 与 Parncutt · Asynchrony versus Intensity，实验 I–III",
        "https://www.ofai.at/papers/oefai-tr-2003-11.pdf"
      ]
    ]
  },
  "peak-span": {
    "title": "高潮已经到了，接下来还有哪一句要说？",
    "question": "听到第一次强奏以后，怎样判断该延长、再走一步，还是让另一层接着唱？",
    "sections": [
      [
        "先读一段已经很强的八小节",
        "Lee 分析普契尼《外套》二重唱结尾时，在局部谱例第 5–12 小节划出一段持续的强区。进入它之前只用了四小节。进入以后，两小节一句，低音反复，人声围绕相近的音高，和声来回，力度长时间没有大变。",
        "这八小节里，听众已经知道下一轮大致会怎样走。下一次重复什么时候会停，反而成了整段最紧要的问题。小节号只针对论文中这段谱例。"
      ],
      [
        "第 10 小节，时间拉宽，里面却更忙",
        "第三轮将尽，歌声添进重音和装饰，速度同时大幅放宽。第 11 小节和声终于从属七回到小调主和弦，这一次没有马上沿原路折回去。前几轮的惯性使这次停下显得特别重。",
        "移到钢琴上，扩大拍与拍的距离和增加拍内的音并不冲突。若把关键一拍展开，仍要让听者知道哪一个和弦原本该再出现，这次却没有回来。"
      ],
      [
        "延长句尾，还是在句尾之后回答？",
        "Goldenberg 把莫扎特的几处反复放在一起看。费加罗一再重申句尾，完整的落点随之推迟。《魔笛》里帕帕盖诺的唱句已经站稳，钟琴却趁人声还拖着长音开始回应。一个把结尾往后移，另一个让伴奏在旧句上叠出后话。",
        "检验的办法是想象拿掉重复。如果原句还在朝一个没有抵达的目标走，扩展发生在句内。如果已经落稳，接下来可以把说话的权利交给伴奏。"
      ],
      [
        "第二次不必再向上跳",
        "看 Goldenberg 的例 8，莫扎特 K.575 慢乐章里，前一次高点有切分，后一次在同音上补进更短的起音，低声部还模仿主要动机。例 7 的 K.466 终乐章则连高点前的那一小节一起重复，使两个高点都落在三小节组合的中间。",
        "一种做法改了拍内的密度，一种做法改了重音在句子中的位置。把第二遍一概抬高八度，会错过这些不靠音域也能增强的可能。"
      ],
      [
        "回到《ninelie》的两个出口",
        "旧稿 Arc 第 99–100 小节和第 103–104 小节，右手后一次整体高了八度。真正改变后续的还有末尾那四个音，它们跨进第 105 小节，让下方的运动在上方已经停住时继续。",
        "若想让高处始终悬而未决，可以让低音有一次预期中的落点暂时落空。若想让高处先得到安顿，可以留住上方，把先前的短答交给下方唱完。两条路的句尾不一样。这些仍是方案，未改动旧稿。"
      ]
    ],
    "refs": [
      [
        "Ji Yeon Lee · 歌剧中的高潮与变体",
        "https://mtosmt.org/issues/mto.20.26.2/mto.20.26.2.lee.html"
      ],
      [
        "Goldenberg · 句末重复中的坚持感，例 1、4 与第 2 节",
        "https://mtosmt.org/issues/mto.06.12.2/mto.06.12.2.goldenberg.html"
      ],
      [
        "Yun Tang · 肖邦两首夜曲的分析与演奏，第三章及谱例 3.6–3.12",
        "https://d1rbsgppyrdqq4.cloudfront.net/s3fs-public/c7/Tang_asu_0010E_22793.pdf"
      ]
    ]
  },
  "lied-register": {
    "title": "纺车不停，歌声从哪里进来？",
    "question": "人声和伴奏都交给钢琴，同一个键要同时扮演两种角色。保住原来的唱区、歌词的重音与伴奏的运动，有时得做取舍。",
    "sections": [
      [
        "《重影》开头先腾出一个音",
        "Madsen 对读舒伯特和李斯特的《重影》（Der Doppelgänger）。前十二小节保留原伴奏的左手，撤去右手原有的伴奏。第 15–22 小节也只留下少量右手伴奏音。歌声相对原印谱低一个八度，反复围着升 F。照搬原伴奏，几个升 F 会在同一音区里争夺注意。",
        "这里撤掉的是原来的伴奏层，右手仍可唱。尤其在 pp、近乎低语的语气里，要求旋律更响会改变人物说话的方式。可以先标出哪些伴奏音反复碰到同一个字，再决定少哪一层。"
      ],
      [
        "《纺车旁的格蕾琴》把碰撞错开",
        "这里有另一种代价。女高音留在原来高度，纺车的十六分音符也在附近。Madsen 列出的错位包括第 3、4、6–9 小节的强拍位置。要是整条歌声下移，手会容易安排，人物的音色也跟着变了。",
        "Damerau 认为错开能让歌声突出，Madsen 却指出节奏和投射清晰度的损失。两文有引用关系。我的理解是，单个字头可以更显眼，一整句的重音却可能更难跟。这两个听感可以同时出现，仍需听辨。"
      ],
      [
        "把几次加厚按顺序摊开",
        "第 22–26 小节歌声下方多出八度，内声也加入纺车的运动。第 29 小节恢复接近开头的写法。第 44 小节才用分解的方式拓宽低音，第 52 小节起给伴奏音型添一条线，直到第 70 小节回到开头材料。后面第 85、94 小节又分开处理加倍与伴奏。",
        "一处紧张来自人声变厚，下一处来自纺车越来越难以忽略。即使都写渐强，两次也有不同的主角。第 29 和 70 小节尤其有用，回到较薄的织体后，原来的转动仍在。"
      ],
      [
        "《小夜曲》多写一遍，多出一个人",
        "Damerau 把《天鹅之歌》里的《小夜曲》读成两个人的对答。高区先唱，第二次移低八度，新增的一轮让两个音区彼此回响。Madsen 还指出，较简易的另选版本在第二轮后就能结束。",
        "如果第二轮停住，高低声区已经各自说完。继续下去，听者才有机会把二者听成对话。高处也有人解释为夜莺。谱面支持回声的存在，人物身份留给听者。"
      ]
    ],
    "refs": [
      [
        "Madsen · 舒伯特与李斯特，正文 89–91、99–100、121–126 页，声部与音区",
        "https://scholarsbank.uoregon.edu//bitstreams/5a36f97d-8833-4471-963c-3d07d42179e8/download"
      ],
      [
        "Anna Maria Damerau · 舒伯特与李斯特的三首歌曲对读，《小夜曲》与《纺车旁的格蕾琴》",
        "https://repository.tcu.edu/server/api/core/bitstreams/3de348ae-6e3f-4eba-a21f-e831940bf26e/content"
      ]
    ]
  },
  "orchestra-piano": {
    "title": "交响乐只剩一架琴，谁来决定最高音？",
    "question": "四组弦乐与二十个声部都能写出 F 大三和弦。移到钢琴上，决定听感的还有五音在哪一拍出现，以及谁在最上面发声。",
    "sections": [
      [
        "《田园》第一乐章第 9 小节，五音晚一拍",
        "Van Dine 的例 6.1–6.2 对照了贝多芬第六交响曲和李斯特的钢琴版。开头八小节弦乐分工容易辨认。到第 9 小节，第二小提琴在第一拍的 C 被移到第二拍，完整的 F 大三和弦在那时出现。",
        "C 是 F 大三和弦的五音。若只给两拍各写一个和弦名称，这一处变化会消失。把第一拍与第二拍并排，才看得出同一和声里哪一拍听起来更满。这里也没有推出弱拍都该补五音的规则。"
      ],
      [
        "第八交响曲开头，长笛让出上缘",
        "第一拍二十个乐器声部只用了三种音名，分布在多个八度里。例 6.3–6.4 中，钢琴版没有搬来最高的长笛声部。Van Dine 认为，那条线若留在上面，会遮住小提琴旋律的开头。",
        "要不要高八度，先找希望听者跟唱的音。若小提琴应当在前，给长笛加亮反而容易听错。若改编想让远处的高音成为主角，原来该删的那条线就有了留下的理由。"
      ],
      [
        "《暴风雨》中的震音有几种去处",
        "第六交响曲第四乐章有四分之三以上的小节出现震音。Van Dine 以第 42–54 小节等处说明钢琴化的处理。通观这一乐章，有保留震音、放慢成反复音或和弦、换成音阶或琶音，也有让次要震音退出的情形。",
        "持续音需要重新激发，反复和弦可以帮忙。风声若正在改变方向，音阶能让方向更清楚。若另一层已给出连续运动，再添一层震音的收益就值得怀疑。这是对几种用途的推测。"
      ],
      [
        "圆号的跳音能留多久",
        "据 Van Dine 转引的 Göllerich 课堂记录，李斯特在讲第七交响曲第二乐章结尾时，提醒学生区分不同乐器的跳音，圆号的短音仍带着较长的余韵。",
        "活泼段落里，同样的跳音点，轻拨的伴奏可以早离键，带旋律的和声可以多留一瞬。先判断哪个音还要支撑下一拍，再决定手指与踏板何时放开。课堂记录并没有给固定的时值比例。"
      ]
    ],
    "refs": [
      [
        "Van Dine · 李斯特改编贝多芬，正文 142、151–158 页，例 6.1–6.5",
        "https://digital.library.unt.edu/ark%3A/67531/metadc28488/m2/1/high_res_d/dissertation.pdf#page=164"
      ]
    ]
  },
  "liszt-motif": {
    "title": "重音变成歌声，怎样认出同一个动机？",
    "question": "当力度、速度和音区一起改变，原来的动机还能靠什么被认出来？从一条跨越几个音的连线读起。",
    "sections": [
      [
        "一条连线留下来的语气",
        "Vidovic 把《b 小调奏鸣曲》第 14–15 小节的 marcato 和第 153–160 小节的 cantando espressivo 放在一起。Arjona 追到更细的一处相似。第 14、33、153–154、191–192 小节等处，动机的第五个音和紧随的两个短音常被连在一起。",
        "一个音发出后，还要带着后两个短音走完。把重音改成歌唱时，只保留音高轮廓却在第五个音后换气，听感可能比整段换个八度变化还大。这是我从分句提出的听辨问题。"
      ],
      [
        "第二个对照，谁在忙？",
        "同曲第 8–11 小节与第 239–242 小节的对照见 Vidovic 例 3。前者有沉重的分量，后者主题变轻，周围有急促的十六分音符。这里可以分别跟踪主题本身与它周围的活动。",
        "若希望同一句重现时有点心急，可以让伴奏先坐不住，主句仍保留原来的呼吸。若十六分音符把每个字都推快了，听者感到的就会是另一种人物性格。"
      ],
      [
        "只抬高通向强拍的三拍",
        "Arjona 对手稿 MS10、MS11 的校读表明，通向第 264、266 小节第一拍的左手八分音符八度，各有三拍从原稿的位置升高了八度。第 263 小节第二拍起还补写了持续强奏的指示。上移与加重在这里可以同时成立。",
        "改动只在走向落点的路上。按原来两小节一口气的分句去读，手位改变仍在一句之内。遇到旧稿听起来偏低的地方，我会分别核对起步、经过和落点，尤其留意低八度线何时结束。"
      ],
      [
        "《匈牙利狂想曲》第 12 号给出的另一条路",
        "第 7–10 与 21–27 小节的音高和节奏材料很接近。Vidovic 把前面的强奏重音与后面更慢、更自由的歌唱对照，见例 4。这里仅靠触键与时间的变化就有很大反差。",
        "如果已经换了气口、触键和伴奏，主句未必还需要一串新花音。若想让人听见同一角色换了口气，保留某个一听就能跟上的节奏特点可能更有用。"
      ]
    ],
    "refs": [
      [
        "Silvije Vidovic · 李斯特第 6、10、12 号匈牙利狂想曲，主题变形与双手分配，例 2–4、10–14",
        "https://digital.library.unt.edu/ark%3A/67531/metadc149679/m2/1/high_res_d/dissertation.pdf"
      ],
      [
        "Alfredo Arjona · 从李斯特《b 小调奏鸣曲》手稿读演奏，MS10–11、MS21，正文 104–105 页等",
        "https://digital.library.unt.edu/ark%3A/67531/metadc804866/m2/1/high_res_d/dissertation.pdf"
      ]
    ]
  },
  "liszt-bridge": {
    "title": "从 24 到 45 小节，连接段里发生了什么？",
    "question": "李斯特《b 小调奏鸣曲》再现部，第二主题群在第 600 小节到来。回看此前的四十五小节，哪一刻让人觉得它快来了？",
    "sections": [
      [
        "手稿里已经有先后次序",
        "据 Arjona 对 MS21 的比较，早稿相应位置有 24 小节，先两次陈述下行音阶动机，再带出含下行七度的动机。定稿第 555–599 小节仍沿用这个次序。以下称它们为甲与乙，分段依论文正文 104–105 页前后。",
        "两版相差 21 小节。定稿改写了材料之间的关系，无法把新增长度直接圈成一块完整插曲。第 600 小节是到达的位置，不计入前面的 45 小节。"
      ],
      [
        "555–568，向上的琶音截住向下的句子",
        "甲往下走，迅速上升的琶音让它提前停住。Arjona 还根据手稿上删去的两个词，主张第 555 小节从第一拍就进入 Più mosso。印谱中剩余文字的位置容易让人把提速读晚。这一点属于作者的版本判断。",
        "我听这类过门最想辨认的是被打断的句尾。若先把句子说完，再停下来加一串快音，快音就失去了打断的作用。两种写法可以有同样的音域，戏剧效果相差很远。"
      ],
      [
        "569–581，四小节的话先说两小节",
        "乙的完整陈述原有四小节。这里取两小节片段，和声随重现改变，片段之间又插入甲的变形。刚才被琶音截断的想法没有消失，现在它来打断另一个想法。",
        "连接段的长度增加，听者连续等候同一句话的时间反而缩短。这里尤其适合对照突然出现的加花。快音过后若还能听见上句，那串快音就在两句话之间产生了后果。"
      ],
      [
        "582–589，片段变短和演奏变快分开发生",
        "接下来的 stringendo 又变形了乙，和声重新趋向降下属方向。前面已经靠截短与穿插增加事件的频率，这里才进一步催紧速度。",
        "在副歌前想让音乐急起来，可以先缩短回答之间的距离，让速度再晚一点改变。两者若同一瞬间发生，很可能只听见突然加速。这里的和声方向属于这首奏鸣曲。"
      ],
      [
        "590–599，最后十小节用熟悉的材料领路",
        "熟悉的连接材料重新出现，接到第 600 小节的第二主题群。按首尾都计入，四段分别有 14、13、8、10 小节。Arjona 还把这里与呈示部第 55–105 小节的准备规模相对照。",
        "若省掉最后十小节，第二主题仍可以很响，听者却少了一次提前认路的机会。对旧稿最有用的问题是，进副歌之前，伴奏、低音或某种接句方式能否先让人知道即将回到哪里？"
      ]
    ],
    "refs": [
      [
        "Alfredo Arjona · 从李斯特《b 小调奏鸣曲》手稿读演奏，MS10–11、MS21，正文 104–105 页等",
        "https://digital.library.unt.edu/ark%3A/67531/metadc804866/m2/1/high_res_d/dissertation.pdf"
      ],
      [
        "Silvije Vidovic · 李斯特第 6、10、12 号匈牙利狂想曲，主题变形与双手分配，例 2–4、10–14",
        "https://digital.library.unt.edu/ark%3A/67531/metadc149679/m2/1/high_res_d/dissertation.pdf"
      ]
    ]
  },
  "opera-returns": {
    "title": "同一部《梦游女》，两种钢琴结局",
    "question": "贝利尼让阿米娜在歌剧结尾唱出喜悦。李斯特和丰塔纳都另选了材料。两人怎样让听者接受新的结局？",
    "sections": [
      [
        "先让一种伴奏穿过段落边界",
        "据 Migeun Chung 例 1B、2B、2C，李斯特先使用引子中的乐队伴奏，第 31–38 小节村民合唱进入时，弦乐拨奏的触感仍在。到 50 小节附近调性变化，合唱的节奏片段经改写，在第 51–62 小节进入左手，右手仍有主题。",
        "同一种短促的触键把引子连到歌声，后来一个节奏又把歌声连到伴奏。若只摘主旋律，会错过这两次连接。一个开头即使没有副歌的音高，也能为整曲提供材料。"
      ],
      [
        "同一句五次出现，中间能退回去",
        "按论文表 3 的分段，第 30–38 小节在降 D 大调，50–62 转到 C 大调，85–93 回降 D，156–167 与 236–248 分别从 D、降 E 大调出发。表中乐句分组依次为四加四、四加二加二加四、四加四、两次扩展型。表列范围包括边界，分组另计。",
        "第二次已经加长，第三次又收短。第一次扩展若变成随后每次都要超过的纪录，便很难写出第三次的熟悉感。末两次有更高的起点，同样长的句子也能有新方向。"
      ],
      [
        "在原有的和声位置改变一个内声",
        "表 3 还把后两次的下属小调处理与原来的大下属并列。以 D 大调为例，单独看 IV 的 G、B、D 和 iv 的 G、降 B、D，外面两个音可以留在原处，中间只移动半音。这是和声缩写示意，未转录原曲的排列。",
        "若旋律正好停在 D，变色可以藏在里面。若旋律唱的是 B，新增的降 B 会有另一种摩擦。此时要判断碰撞是否正合句意，也可以等原音离开再变。和弦符号本身回答不了这个问题。"
      ],
      [
        "李斯特把两个人的歌放在一起",
        "两首咏叹调的乐句、进行曲般的节奏和和声走向有相似处。第 220–227 小节两条旋律分置不同音区，左手大跳，上方还有持续颤音。最终收束时，李斯特又从第一幕五重唱取材。见例 4B 及曲式分析。",
        "先比较两条歌声各自在哪里换气，再看颤音的意义。它能让高处保持振动，下面的跃进就能同时改变距离。要是两条线在同一处都急于说完重音，高处再活跃也未必听得出两个人。"
      ],
      [
        "丰塔纳让短句留在同一个低音上",
        "丰塔纳作品 14 让阿米娜的材料在前，随后突出埃尔维诺。按 Chung 表 5 和例 16，尾声第 118–129 小节反复使用男主角主题开头的短句。降 D 主持续音、属七和声与快速三连音让它带上舞蹈感。",
        "李斯特让先前分开的声音相遇，丰塔纳让一个人说过的话换成庆祝的语气。若只统计转调、声部和技巧的种类，容易低估后者。两版各自选择了最后应该记得谁。"
      ]
    ],
    "refs": [
      [
        "M. Chung · 《梦游女》两版幻想曲，表 2、3、5，例 4B、6–7",
        "https://digital.library.unt.edu/ark%3A/67531/metadc500053/m2/1/high_res_d/dissertation.pdf#page=46"
      ]
    ]
  },
  "virtuoso-hands": {
    "title": "强奏少弹几颗音，怎样听出声部还在？",
    "question": "李斯特的狂想曲里，最响的地方也会省音。要判断省掉的东西有多重要，得先沿着两只手各自走过一遍。",
    "sections": [
      [
        "一次跨越先看出发点",
        "Vidovic 例 10 从三首匈牙利狂想曲中找出以拇指或小指开始、结束的快句。例 13 的第 12 号第 236–238 小节，还能看出快速换位之前给跳进留下的时间。起止指法是这些例子的观察，不能套到所有手型。",
        "大十度柱式和弦、分开奏的十度、前一音离键后再跳十度，对手的要求相差很大。记录最后必须按住的音、最早能离开的时刻、下一次必须到达的位置，比画一条八度上限更有用。"
      ],
      [
        "震音与跑动需要不同的空间",
        "第 12 号第 254–255 小节的震音把双手活动范围错开。到第 260–265 小节，可对照一只手承担复杂音型时另一手怎样简化与支撑。见 Vidovic 例 11、14b。",
        "若一手需要反复旋转，另一手又要穿过同一区域，难处可能在两次移动相遇的瞬间。先看高音能否由原来的手多留半拍，或让另一手提早接住中间音。具体指法还须在琴上验证。"
      ],
      [
        "fff 之下，左手究竟补了什么",
        "第 6 号第 201 小节和第 12 号第 269–272 小节见例 12。右手局部有省音，左手仍加固总体音响。研究者把这种安排解释为便于快速演奏。它能说明音响有支撑，尚不能证明任一条旋律都照常可听。",
        "删去重复的和弦音，另一手可能已经给足重量。删去高音区一直在回答的节奏，低处再响也无法直接代替。若希望听者感到众声突然合一，原先的回答至少得有一个让人听明白的收口。"
      ],
      [
        "《狩猎》里的交替音，重音归哪只手？",
        "Han Wang 对《超技练习曲》第八首的建议是，先把交替音暂时合起来，再分别把重音交给左手和右手，恢复交替。紧接着讨论的附点段落，危险则在于尾端短音被赶得含混。",
        "这篇演奏研究给编配的启发是把指法分工与节奏分组分开。两只手可以平均轮流，强调的位置却应由乐句决定。若每次换手都冒出一个重音，原本的切分就可能听不见。"
      ],
      [
        "《扫雪》里始终在动的那一层",
        "Wang 把第十二首的震音与半音阶分别联系到弥漫的雪和穿过其间的风。这是演奏者的形象解释。两种技巧在持续时间、方向感上的差别，可以独立于标题来读。",
        "连续震音使一个响度得以变化，半音阶让耳朵沿一条路径移动。想让内声从背景中浮出来，可以先问哪一层应当一直在场、哪一层只在转弯时才需要现身。"
      ]
    ],
    "refs": [
      [
        "Silvije Vidovic · 李斯特第 6、10、12 号匈牙利狂想曲，主题变形与双手分配，例 2–4、10–14",
        "https://digital.library.unt.edu/ark%3A/67531/metadc149679/m2/1/high_res_d/dissertation.pdf"
      ],
      [
        "Han Wang · 李斯特《超技练习曲》演奏研究，《狩猎》与《扫雪》，例 16、27",
        "https://kuscholarworks.ku.edu/bitstreams/044c4a66-93ba-428b-a369-d98d7b03877d/download"
      ],
      [
        "Van Dine · 李斯特改编贝多芬，正文 142、151–158 页，例 6.1–6.5",
        "https://digital.library.unt.edu/ark%3A/67531/metadc28488/m2/1/high_res_d/dissertation.pdf#page=164"
      ]
    ]
  },
  "frame-return": {
    "title": "开头可以先听见伴奏，结尾可以只留下它",
    "question": "从第一声音响到第一句旋律，中间发生的事能给结尾留下什么？",
    "sections": [
      [
        "先找到真正开口的位置",
        "Caplin 在例 1.5 讨论贝多芬 Op.135 第三乐章。第 1–2 小节四件弦乐器先后进入，逐渐凑成主和弦，第 3–4 小节才出现有鲜明轮廓的基本乐思。前两小节已经让听者知道身在何处，后两小节才让人有东西可以跟唱。",
        "把一个长引子分成两层看。前面可以有独立的钢琴乐句。到了主歌门口，再问从哪一拍起，伴奏已经属于下一段。"
      ],
      [
        "开端可以有第二种去向",
        "《光るなら》参考谱第 13–14 小节与第 105–106 小节，低音位置、短和弦的节奏和音区非常接近。第一次高声部腾出一整小节，第二次让和弦在高处保持。第 107 小节，前面在中间反复短弹的和弦成为停住的最后一个和弦。",
        "试着遮住高音谱表，再看两次低声部怎样走向同一个低音。露出上谱表以后，留意同一个落点为什么一次向前，一次停住。"
      ],
      [
        "改动幅度与段落边界",
        "McAdams、Goodchild 与 Soden 讨论听觉分组时，把突然改变音色等属性与听到分界联系起来。多个属性同处改变，边界可能更突出。文章研究的是管弦乐，这里借它提出钢琴上的问题。",
        "在首稿第 88–89 小节标出旋律音区下降、和弦变薄、低声部节奏更换三个时刻。要的是换景，就保留这个切口。要的是换气，可以让原来的内声多走半句。"
      ],
      [
        "听得出关系，未必需要相同节拍",
        "舒曼 a 小调钢琴协奏曲 Op.54 的间奏曲中段有钢琴与大提琴的对话，随后音乐不停顿地进入终乐章，首乐章主题又以大调面貌出现。改编者自述里提到过借用协奏曲的尝试，成稿已经放弃那个设想。",
        "把协奏曲当作单独的曲式读例。低音如何回话，什么材料在段落之间仍能被辨认，这两个问题可以迁移到钢琴独奏。"
      ]
    ],
    "refs": [
      [
        "William Caplin · 主题从哪里开始，贝多芬 Op.135 第三乐章，例 1.5",
        "https://www.some.ox.ac.uk/wp-content/uploads/2020/08/28.-Caplin-1998-Some-basic-formal-functions.pdf#page=7"
      ],
      [
        "McAdams、Goodchild 与 Soden · 配器与听觉分组，第 6 节的段落边界",
        "https://mtosmt.org/issues/mto.22.28.3/mto.22.28.3.mcadams.php"
      ],
      [
        "洛杉矶爱乐 · 舒曼 a 小调钢琴协奏曲，间奏曲的对话与终乐章的主题",
        "https://www.laphil.com/works/piano-concerto-in-a-minor-op-54"
      ]
    ]
  },
  "chord-attacks": {
    "title": "和弦的重量从哪一层传来？",
    "question": "旋律落点相同，又都是四个键，为什么一个像落地，一个像还想走？",
    "sections": [
      [
        "先分开两种密度",
        "把一串流动的分解音归并为和声，可能得到丰富的七和弦。回到实际弹奏的瞬间，手指每次却可能只落一个键。前者回答这一段有哪些音彼此关联，后者回答重音在哪里出现。踏板能留住先前的声音，却不会让那些声音同时重新发音。",
        "把《光るなら》首稿第 126–127 小节的低音圈出来，另看每个低音之后第一个真正同时按下的和音。若离得很远，听者需要靠余响把它们合在一起。"
      ],
      [
        "同样的外框，内侧差一个半音",
        "以 D 为低音。上方同时弹 A、D、升 F、A，内侧的 D 又确认了一次根音。把这个 D 降到升 C，外侧八度没动，和声已经有了大七音。若上方 A 延长，内声还可以在持续中走完这半音。",
        "比较三种意图。第一拍要稳定，就暂留 D。第一拍需要明亮的悬念，就保留升 C。若句子需要往前唱，听内声移动时会不会抢走主旋律的下一字。"
      ],
      [
        "分清排列与重复",
        "Aarden 与 von Hippel 提醒，低处留大间距会改变哪些音最容易被重复。他们分析了众赞歌与弦乐四重奏。一个和弦里低音被重复，有时是排列带来的结果。钢琴的音区、实际跨度和踏板还会改变听感。",
        "需要低处清楚时，让低八度先定方向，三音或带色彩的音交给中间音区。若想要一团深色的共鸣，可以把间距收紧，随后检查换和声时哪些音还在响。"
      ],
      [
        "先后响起也有物理原因",
        "Goebl 对 22 位钢琴演奏者的研究区分了手指触键与琴槌击弦。旋律音比其他音更早响起的现象，在手指刚接触琴键的时刻大幅减弱。力度不同本身就能让琴槌在不同时刻抵达。",
        "不能据此给所有 MIDI 和弦加同样的提前量。先看顶音能否借力度和时值唱出来。真正需要滚奏或低音先行时，再决定哪一个音对齐拍点。"
      ]
    ],
    "refs": [
      [
        "Aarden 与 von Hippel · 和弦排列怎样影响重复音的选择，第 2.2 节",
        "https://mtosmt.org/retrofit/mto.04.10.2/mto.04.10.2.aarden_hippel_2.2.php"
      ],
      [
        "Werner Goebl · 钢琴旋律为什么先响，琴槌运动与力度的关系",
        "https://pubmed.ncbi.nlm.nih.gov/11508980/"
      ],
      [
        "Goebl 与 Parncutt · Asynchrony versus Intensity，实验 I–III",
        "https://www.ofai.at/papers/oefai-tr-2003-11.pdf"
      ]
    ]
  },
  "relay-line": {
    "title": "一个音留在原处，音乐怎样回家？",
    "question": "过渡时，能否让听者先听出回归，再听见完整主题？",
    "sections": [
      [
        "门德尔松让同一个 B 改变含义",
        "《无词歌》Op.19 No.1 第 25–29 小节附近，旋律围绕 B 活动。在 G 大三和弦里它是三音，到了 B 大三和弦里它成为根音，后者又引向主调 E 大调。上声部仍在围绕熟悉的音唱，低声部已经改变了方向。",
        "在两个乐段的交界处先找一个可以留下的音。判断它在两边分别是什么和弦音，再决定把它持续住、用邻音围绕，还是交给另一只手。"
      ],
      [
        "把波浪分成三条线",
        "Ken Johansen 把这首作品的外声部听作二重唱，两手分担中间的十六分音符。连续的表面下，低音能有自己的句子。结尾六小节的主音持续低音又让运动慢慢安定下来。",
        "把中间跑动拿掉，只读外声部。若低音每次都从根音重新出发，检查其中哪一个可以成为上句留下的经过音。随后恢复分解音，听低音会不会被盖住。"
      ],
      [
        "肖邦先改变步伐，再交出共同音",
        "据 Yun Tang 的分析，Op.62 No.1 第 62–67 小节，左手从切分转为均匀的八分音符。降 E 在降 A 大调中是属音，换写为升 D 后又属于 B 大调。第 67 小节右手接过这个音，颤音把回归的一刻拉长。",
        "准备一次回归，节奏可以先变，音高稍后才转手。检查交接两边的音值与力度，让人听到同一个音在延伸。"
      ],
      [
        "记谱会改变交接的听感",
        "肖邦国家版说明，第 67 小节起，与颤音主音同高的小音符提示从主音开始，避免额外重弹一次。第 31 小节左手另有两个侧重不同的读法，一种强调低音线，一种强调和声。",
        "先弄清编辑记号，再判断句子里有没有多出的重音。回到首稿第 117–118 小节，可保留上方回声的八度落差，让两小节相同的左手首击承担连接。"
      ]
    ],
    "refs": [
      [
        "门德尔松《无词歌》Op.19 No.1 · 第 25–29 小节的共同音与结尾持续低音",
        "https://skole.nl/images/documents/Mendelssohn%20Op.%2019%20nr.%201%20analyse%20EN.pdf#page=1"
      ],
      [
        "Ken Johansen · 门德尔松 Op.19b No.1，外声部二重唱与双手分担的十六分音符",
        "https://www.informance.biz/browse/199-song-without-words-op-19b-no-1/1323-introduction"
      ],
      [
        "Yun Tang · 肖邦两首夜曲的分析与演奏，第三章及谱例 3.6–3.12",
        "https://d1rbsgppyrdqq4.cloudfront.net/s3fs-public/c7/Tang_asu_0010E_22793.pdf"
      ],
      [
        "肖邦国家版 · 夜曲演奏说明，Op.62 No.1 第 31、67 小节",
        "https://www.chopin-nationaledition.com/wp-content/uploads/2017/05/nocturnes_commentaries.pdf#page=5"
      ]
    ]
  },
  "reply-register": {
    "title": "低声部在唱，高处可以说多少话？",
    "question": "低音接唱时，怎样让上方的和弦有自己的节奏，又不抢句首？",
    "sections": [
      [
        "舒曼在一首小曲里给出两种回答",
        "《童年情景》第 11 首开头的主线在上，第 5–8 小节可以跟着低声部走。到第 9 小节，下面的旋律跳进并作模进，右手用短的反拍和弦陪它。第 21–24 小节，快速六度、低音单音和带突强的五音和弦轮流出现。",
        "反拍也能很响。先判断这一拍是歌声之间的应答，还是突然插话的重音。要给低声部让出句首，先改变高音进入的时刻和长度。"
      ],
      [
        "李斯特移动的是歌声的位置",
        "Van Dine 对照《渔家女》时指出，李斯特保留了原先紧凑的伴奏，却把旋律降低八度，安放在两手之间。《圣母颂》里，两手还要分担快速的伴奏音。看起来忙的是手，听者要跟住的那条线可以很慢。",
        "把旋律写在中间，先标哪只手接住它的每个长音。遇到换手，让前一个音有足够的时值，并让接手的音延续原来的力度走向。"
      ],
      [
        "勃拉姆斯让回答落在更强的位置",
        "Mutch 分析 Op.118 No.4 开头的卡农。先行声部在二拍子的弱拍进入，后一声部晚一拍，在强拍到达低八度。第 17–20 小节上声部的半音上行，在随后的模进中转到低处，上方则转为下行。",
        "晚进的声音仍可能抢走注意力。写回应以前，先检查它的第一拍和最高音在哪里。若它确实应当成为下一句的主角，就允许重音把焦点带走。"
      ],
      [
        "回到首稿第 149–152 小节",
        "低处连续运动到第 150 小节末，接着左手进入歌唱音区，右手高处八分音符一串接一串。两手都有清楚的轮廓，此时最难分辨的是谁在起句。",
        "一种写法让右手在左手长音后才落短和弦。另一种保留高处连续运动，让低声部的第一个语气提早出现在上一小节。比较时从第 149 小节开始，听到第 152 小节再判断。"
      ]
    ],
    "refs": [
      [
        "Pearson · 舒曼《童年情景》第 1、3、11 首，低声部与反拍和弦",
        "https://qualifications.pearson.com/content/dam/pdf/A%20Level/Music/2013/Teaching%20and%20learning%20materials/UNIT_3_-_23__Schumann_-_Kinderscenen_Op__15_-_Nos__1_3_and_11_June_2017.pdf#page=2"
      ],
      [
        "Van Dine · 李斯特的歌曲改编，《渔家女》与《圣母颂》的声部分配，正文第 81–83 页",
        "https://fileserver-az.core.ac.uk/download/70998656.pdf#page=91"
      ],
      [
        "Caleb Mutch · 勃拉姆斯 Op.118 No.4，卡农的重拍和终止的歧义，例 1–3",
        "https://calebmutch.com/uploads/Mutch-Contestable-Cadences.pdf#page=3"
      ]
    ]
  },
  "melodic-memory": {
    "title": "哪一拍，才听出开头回来了？",
    "question": "在谱上找到几颗相同的音，离听众认出一个乐句还有多远？",
    "sections": [
      [
        "让一句旋律慢慢露面",
        "Bailes 请 32 位听者辨认 120 条旋律，记录认出来的时刻。她的一个模型里，最有解释力的线索主要来自时值和音高组合的独特程度。某一拍多停一下，可能比前面的连续上行更有辨识度。后一句是改编时值得尝试的推想。",
        "在谱上圈两处。一处是旧材料最早出现的地方，一处是自己听到这里才敢接着哼的地方。两处之间的音乐值得保留，尤其当它恰好能带人跨过段落边界。"
      ],
      [
        "两次出现之间，听过什么？",
        "Dowling、Kwak 与 Andrews 把陌生旋律移调重现，也写出走向相同、音程不同的干扰项。短暂空白后，听者很依赖旋律的升降轮廓。中间听过别的旋律后，精确音程的相对作用在部分实验中增加。换用完整民歌曲调，结果又有差别。",
        "同一句隔一拍回答和隔两段再现，可以试着保留不同的东西。相隔很远时，除了升降方向，再检查最有特征的跳进、停顿和后一句的节奏。这个取舍仍得回到曲子里听。"
      ],
      [
        "自己知道答案，可能听得太清楚",
        "Dowling 把两条旋律的音逐个交错。拉开两条线的音区有助于分辨，事先告诉听者要找哪条熟悉的曲调也会改变结果。钢琴上的和弦会同时发声，延音踏板又会把先后的声音混在一起，实验没有直接检验这种织体。",
        "先让没看谱的人说说哪一句听起来熟，再提示要找的声部。两次听到的东西可以不一样。写谱的人已经知道该跟哪条线，自己复听时把这个条件记下来。"
      ],
      [
        "听者刚要接唱，音乐就转弯了",
        "BaileyShea 比较贝多芬第一钢琴奏鸣曲开头与肖邦《夜曲》Op.55 No.1。贝多芬把开头的材料截短，肖邦第三次起句仍像前两次，随后逐渐改变方向，走向终止。两种写法都让重复产生了对下一句的期待。",
        "回看旧稿时可以把问题倒过来。听者已经能猜到下一拍了吗？如果能，接下来才有机会换掉低音、延后回答，或者让熟悉的句尾完全照旧，把变化留给伴奏。"
      ]
    ],
    "refs": [
      [
        "Dowling、Kwak 与 Andrews · 辨认陌生旋律时，间隔内有无干扰怎样影响轮廓与音程的作用（摘要）",
        "https://pubmed.ncbi.nlm.nih.gov/7885812/"
      ],
      [
        "W. J. Dowling · 两条旋律交错时，音区和事先提示的作用，实验 II、III",
        "https://acousticslab.org/RECA293/293Files/293Downloads/Dowling1973_InterleavedMelodies.pdf#page=1"
      ],
      [
        "Freya Bailes · 听众何时认出熟悉的旋律，节奏与音高的线索（摘要）",
        "https://researchers.westernsydney.edu.au/en/publications/dynamic-melody-recognition-distinctiveness-and-the-role-of-musica/"
      ],
      [
        "Matthew BaileyShea · 贝多芬 Op.2 No.1 与肖邦夜曲 Op.55 No.1，重复后的两种继续方式，例 1、3b",
        "https://journals.library.columbia.edu/index.php/currentmusicology/article/download/5033/2302/8721#page=2"
      ]
    ]
  },
  "after-arrival": {
    "title": "高潮落下以后，哪一层还在往前走？",
    "question": "最紧张的一拍、和声解决的一拍、手终于慢下来的一拍，分别在哪里？",
    "sections": [
      [
        "先听出两次不同的重音",
        "肖邦第二谐谑曲里有两处很近的重音。Keele 把第 540 小节看作张力的高点。四小节的下行过后，到第 544 小节强拍，双手终于落回降 B 小调。此后仍有强烈的两小节节奏反复，和弦转位让低音能继续级进。和声已经给了答案，节奏还留着刚才的冲劲。",
        "从最后一次上冲读到解决以后两句。试着解释每一次重音分别在催促什么，又在哪一拍让人松了一口气。"
      ],
      [
        "把副歌的入口和终止分开",
        "Nobile 在 §2.6 讨论两类副歌。一类把之前累积的期待交给副歌第一拍去满足。另一类进入副歌后，仍要走到句尾才给出明确的和声收束。钢琴上一砸出低八度，两类开头都可能很有分量。",
        "对照第五稿第 129–130 和 142–143 小节。第一次有更大的音区变化。第二次低音移向主音，右手也停在长和弦上。这两处值得用不同方式强调。"
      ],
      [
        "两句话在哪一拍共用一个和弦",
        "Cubero 并读肖邦两首玛祖卡。在 Op.63 No.2，第八小节的属和弦结束前句，第九小节仍从属功能起步，两句界限清楚。Op.67 No.2 的同一个属和弦却同时承担前句收尾和后句开头。相同功能可以重新起句，也可以让前后两句真正重合。",
        "分两次打拍子，一次跟前句唱到末尾，一次从后句开头唱起。标出两次都唱到的那一拍。单纯踩着踏板让旧音多响一会儿，只能说明音响有重叠。"
      ],
      [
        "最响的一刻过去，和声还记得什么",
        "Johnston 分析拉赫玛尼诺夫的歌曲《A-u!》时，在尾奏里找到了高潮处两种音高材料混合后的痕迹。尾奏已经安静下来，听觉上的不安仍有来处。对钢琴改编很有启发，强段留下的痕迹也可以只是和弦里一个显眼的音。",
        "先听尾奏中哪一个音使人迟迟不肯落定，再回到高潮寻找它的来历。《My Dearest》里我选的是第 133 小节的降 A，它只保留了很短时间。两首作品在这里有不同的和声做法。"
      ]
    ],
    "refs": [
      [
        "Christy Keele · 肖邦四首谐谑曲的高潮，例 1.3 与第 33–34 页",
        "https://scholarworks.iu.edu/iuswrrest/api/core/bitstreams/a7409777-2142-4aa6-a5a2-9838b05e4f50/content#page=33"
      ],
      [
        "Blair Allen Johnston · 拉赫玛尼诺夫的和声与高潮，第 22–23、66–67 页",
        "https://deepblue.lib.umich.edu/bitstream/2027.42/63739/1/blarzn_1.pdf#page=37"
      ],
      [
        "Diego Cubero · 浪漫主义乐段的前后句如何相接，§7–10、17–18",
        "https://mtosmt.org/issues/mto.21.27.4/mto.21.27.4.cubero.html"
      ],
      [
        "Drew Nobile · 副歌的第一拍与句末终止，§2.6 及例 8",
        "https://www.mtosmt.org/issues/mto.22.28.3/mto.22.28.3.nobile.html"
      ]
    ]
  },
  "new-passage": {
    "title": "写出新段落之后，下一句有什么不同？",
    "question": "钢琴独奏加了一段原曲里没有的音乐，听众靠什么认出它与前后属于同一首歌？",
    "sections": [
      [
        "引子可以反复回来，每次与主句靠得更近",
        "Kim 比较贝多芬《悲怆》与弦乐四重奏 Op.132 的首乐章。《悲怆》的慢板再次出现时，与快板有明显分界。Op.132 第 75 小节起，开头的音型能独立拉长。第 193 小节，它又能融进较快的主题。记住一个开头，靠的有时是重新听见那一整段，有时是认出它已经成了另一句话的一部分。",
        "读《若能绽放光芒》参考谱时，把第 5 和 97 小节的右手单列，再换上各自低音。接着去找第 101 小节只用两轮就讲完的问答。一个改了和声，一个缩短了时间。"
      ],
      [
        "先听到主题下面的音乐",
        "贝多芬在谈到钢琴变奏曲 Op.35 的信里说到，引子先出示主题的低音，之后从二声部写到三声部、四声部，主题才完整出现。细看第二次低音出现时，上下声部互补成连续八分音符，原先只是填空的上方和弦音，已经让人预感到后来会唱出的线条。",
        "如果开头不想直接唱副歌，可以从伴奏里挑出一条有方向的线。它第一次独立成句，第二次仍在原位置，听众这才发现上面还可以长出一首歌。这里借用的是先后关系。"
      ],
      [
        "认出旧材料与期待新段落，发生在不同的拍子上",
        "Tsai 讨论奏鸣曲再过渡时，把引起注意的变化和提示即将回归的主题线索分开。音色、奏法变了，耳朵会被吸引。随后听见一个熟悉的片段，才可能猜到将要回来的是哪一句。文章提出的是理论模型，在流行钢琴改编里仍要逐段听。",
        "《My Dearest》两次渐慢之后，休止前相同的和弦足以让我认出旧位置。休止后，高八度的单音和迟迟未落的低音，又使我不再那么确信会接回原来的强奏。"
      ],
      [
        "把扩写暂时拿掉，听它改变了后面哪一句",
        "比较两份整稿会同时听到速度、力度与配器的差别。要判断一段扩写的作用，先保留同一个入口和出口，分别听全段、直连与两个半段。删节处没重写，尤其要提防把换手位的生硬误判为段落本身多余。",
        "第五稿的第 39 小节在四份对听里用的是同一份演奏数据。第 35 小节存在时，我倾向于把其中一条内声听成回话。直接接过去时，它反而像从第 34 小节长音下自然生出的新句。两种听法都值得保留。"
      ]
    ],
    "refs": [
      [
        "Catrina Sorae Kim · The Romantic Introduction，第 29–30 页与第 2 章，贝多芬反复出现的引子",
        "https://urresearch.rochester.edu/fileDownloadForInstitutionalItem.action?itemFileId=190688&itemId=36897#page=40"
      ],
      [
        "Chen-Gia Tsai · 预感主部回归的听觉线索，前瞻记忆的理论模型",
        "https://journals.sagepub.com/eprint/I6FUJWHCAJRZZ2PKKW3Q/full"
      ],
      [
        "College Music Symposium · A Structural Model for the Eroica Finale?，贝多芬 Op.35 引子与书信",
        "https://symposium.music.org/22/articles/a-structural-model-for-the-eroica-finale"
      ],
      [
        "巴登-符腾堡教学资料 · Das Variieren in der Musik，贝多芬 Op.35 与第三交响曲终曲",
        "https://rp.baden-wuerttemberg.de/fileadmin/RP-Internet/Tuebingen/Abteilung_7/Fachberater/_DocumentLibraries/Documents/Beethoven_Variieren.pdf#page=8"
      ]
    ]
  }
};
const earLog = [[[46,"M",10,0],[47,"m",11,0],[46,"m",10,0]],[[45,"m",9,0],[50,"m",7,2],[45,"M",10,1]],[[55,"m",4,1],[54,"M",2,1],[53,"M",5,0]],[[46,"m",10,0],[49,"M",9,1],[46,"M",10,0]],[[55,"M",3,1],[55,"m",4,1],[55,"M",7,0]],[[52,"m",1,1],[52,"M",0,1],[51,"M",3,0]],[[48,"M",5,2],[50,"M",7,2],[48,"m",5,2]],[[50,"M",2,0],[48,"m",9,1],[50,"m",2,0]],[[58,"m",3,2],[60,"m",9,1],[59,"m",11,0]],[[64,"m",1,1],[63,"M",8,2],[63,"M",8,2]],[[66,"M",11,2],[65,"m",2,1],[65,"m",2,1]],[[58,"M",10,0],[58,"M",10,0],[60,"M",0,0]],[[65,"M",1,1],[63,"m",0,1],[63,"M",8,2]],[[57,"m",6,1],[57,"m",9,0],[59,"m",11,0]],[[66,"M",2,1],[64,"M",0,1],[64,"M",0,1]],[[63,"m",8,2],[61,"M",6,2],[61,"m",6,2]]];
