/* WAMEED Core Application Logic (Preserved + Deduplicated V41 + Unified API Key) */
/* =====================================================================
       وَمِيض (WAMEED) — Official Edition with Water-Droplet Motion,
       Live Glass Transparency/Blur Controls & Full YouTube-Style Settings
       ===================================================================== */

    const I18N = {
      ar: {
        brandTitle: 'وَمِيض',
        brandTagline: 'منصتك الخاصة للمشاهدة',
        sessionTimeLabel: 'مدة جلستك:',
        pasteLink: 'رابط يوتيوب',
        controlCenterBtn: 'لوحة التحكم',
        homeHeading: 'الرئيسية',
        homeSub: 'مشاهدة هادئة بلمسة مائية مرنة وتحكم كامل بالشفافية والمشغّل',
        heroBadge1: 'مشغّل وَمِيض الخاص',
        heroBadge2: 'تحكم بالشفافية',
        heroBadge3: 'تكرار A-B وملاحظات',
        heroTitle: 'عالمك الخاص في يوتيوب — بروح هادئة وتفاعل حي',
        heroDesc: 'اضغط على أي فيديو لتجربة المشغّل الخاص بالسحب السريع، أو افتح لوحة التحكم السريعة لتعديل الشفافية والصوت والسطوع، أو خصص كل تفصيلة من نافذة الإعدادات المستقلة.',
        heroPlayNow: 'تشغيل فوري',
        backHome: 'الرئيسية',
        ambientMode: 'إضاءة محيطية',
        pipShort: 'نافذة عائمة',
        theaterMode: 'سينما',
        audioModeActive: 'وضع الاستماع الصوتي بالخلفية',
        unlockBtn: 'فتح قفل المشغّل',
        playerSettingsTitle: 'إعدادات مشغّل وَمِيض',
        qualityHeading: 'الجودة',
        speedHeading: 'سرعة التشغيل',
        captionsHeading: 'الترجمة النصية', audioProfileHeading: 'نمط الصوت',
        loopBtn: 'تكرار المقطع',
        likeBtn: 'إعجاب',
        likedBtn: 'أعجبني',
        saveBtn: 'حفظ',
        savedBtn: 'محفوظ',
        queueBtn: 'للقائمة',
        shareBtn: 'نسخ',
        subscribe: 'اشتراك',
        subscribed: 'مشترك',
        upNext: 'التالي في المشاهدة',
        commentsTitle: 'التعليقات', sortTop: 'الأكثر صلة', sortNewest: 'الأحدث', postCommentBtn: 'نشر', notesTitle: 'ملاحظاتك المربوطة بالثانية',
        notesHint: 'اضغط على الوقت للقفز المباشر',
        notePlaceholder: 'اكتب ملاحظة عند اللحظة الحالية...',
        addNoteBtn: 'تثبيت',
        noNotesYet: 'لا توجد ملاحظات بعد — أضف أول ملاحظة وسيتم ربطها بالثانية تلقائياً.',
        subsHeading: 'الاشتراكات',
        subsSub: 'قنواتك المتابعة بصفاء تام',
        libraryHeading: 'المكتبة',
        librarySub: 'المحفوظات، السجل، الإعجابات، وقائمة التشغيل',
        tabSaved: 'المحفوظات',
        tabHistory: 'السجل',
        tabLiked: 'المعجب بها',
        navHome: 'الرئيسية',
        navSubs: 'الاشتراكات',
        navLibraryShort: 'المكتبة',
        navQueueShort: 'القائمة',
        navSearch: 'بحث',
        openBtn: 'تشغيل',
        searchPlaceholder: 'ابحث في فيديوهاتك أو الصق رابط يوتيوب مباشر...',
        searchOnYt: 'البحث في يوتيوب مباشرة', searchActionBtn: 'بحث', connectSearchKeyBtn: 'ربط مفتاح بحث يوتيوب', accountsModalTitle: 'حساباتك في وَمِيض', accountsModalSub: 'لكل حساب سجل مشاهدات واشتراكات ومكتبة مستقلة', addAccountHeading: 'إضافة أو ربط حساب يوتيوب جديد', importHistoryBtn: 'استيراد سجل يوتيوب (JSON)', addAccountSubmit: 'إضافة وتفعيل',
        settingsWindowTitle: 'إعدادات وَمِيض الشاملة',
        settingsWindowSub: 'تخصيص كامل للمظهر، الشفافية، التشغيل، البيانات، والخصوصية',
        ccHeader: 'لوحة تحكم وَمِيض السريعة',
        ccVol: 'الصوت',
        ccBright: 'السطوع',
        ccAlpha: 'الشفافية',
        ccFocusLabel: 'التركيز',
        urlModalTitle: 'تشغيل أي رابط من يوتيوب',
        urlModalSub: 'يجلب عنوان الفيديو والقناة تلقائياً داخل مشغّل وَمِيض',
        cancel: 'إلغاء',
        playNow: 'تشغيل الآن',
        catAll: 'الكل',
        catDoc: 'وثائقيات',
        catCulture: 'سينما وثقافة',
        catScience: 'علوم وتقنية',
        catCalm: 'طبيعة 4K',
        catCustom: 'روابطك',
        primaryRole: 'أساسي',
        secondaryRole: 'ثانوي',
        channelVerified: 'قناة متصلة بيوتيوب',
        videosCount: 'فيديو',
        allSubscribed: 'كل القنوات',
        emptyList: 'لا توجد عناصر هنا بعد.',
        toastCopied: 'تم النسخ',
        toastSaved: 'تم الحفظ',
        toastUnsaved: 'تمت الإزالة من المحفوظات',
        toastAddedQueue: 'تمت الإضافة للقائمة',
        toastUrlLoaded: 'تم تشغيل الرابط من يوتيوب',
        toastInvalidUrl: 'الرجاء إدخال رابط يوتيوب صحيح',
        toastLocked: 'تم قفل اللمس في المشغّل',
        toastUnlocked: 'تم فتح قفل المشغّل',
        toastFocusOn: 'وضع التركيز نشط',
        toastFocusOff: 'تم إيقاف وضع التركيز',
        toastSleepSet: 'مؤقت النوم:',
        toastSleepOff: 'تم إيقاف مؤقت النوم',
        toastHistoryCleared: 'تم مسح سجل المشاهدة بنجاح',
        toastAbA: 'تم تحديد نقطة البداية (A)',
        toastAbB: 'تكرار المقطع بين A و B نشط',
        toastAbOff: 'تم إلغاء تكرار A-B',
        minutes: 'دقيقة',
        pausedLabel: 'متوقف',
        sleepTimer: 'مؤقت النوم'
      },
      en: {
        brandTitle: 'WAMEED',
        brandTagline: 'Your Personal Viewing Space',
        sessionTimeLabel: 'Session:',
        pasteLink: 'YouTube Link',
        controlCenterBtn: 'Quick Panel',
        homeHeading: 'Home',
        homeSub: 'Calm viewing with fluid water-drop motion and live transparency controls',
        heroBadge1: 'WAMEED Custom Player',
        heroBadge2: 'Live Transparency',
        heroBadge3: 'A-B Loop & Notes',
        heroTitle: 'Your personal YouTube — calm soul, living motion',
        heroDesc: 'Open any video for swipe-driven playback, open the Quick Panel to tune transparency, volume & brightness, or customize everything in the dedicated Settings window.',
        heroPlayNow: 'Play Now',
        backHome: 'Home',
        ambientMode: 'Ambient Glow',
        pipShort: 'Floating PiP',
        theaterMode: 'Theater',
        audioModeActive: 'Background Audio Mode',
        unlockBtn: 'Unlock Player',
        playerSettingsTitle: 'WAMEED Player Settings',
        qualityHeading: 'Video Quality',
        speedHeading: 'Playback Speed',
        captionsHeading: 'Subtitles & Captions', audioProfileHeading: 'Audio Profile',
        loopBtn: 'Loop Video',
        likeBtn: 'Like',
        likedBtn: 'Liked',
        saveBtn: 'Save',
        savedBtn: 'Saved',
        queueBtn: 'Queue',
        shareBtn: 'Copy',
        subscribe: 'Subscribe',
        subscribed: 'Subscribed',
        upNext: 'Up Next',
        commentsTitle: 'Comments', sortTop: 'Top', sortNewest: 'Newest', postCommentBtn: 'Post', notesTitle: 'Timestamped Notes',
        notesHint: 'Tap any timestamp to jump right there',
        notePlaceholder: 'Write a note pinned to the current second...',
        addNoteBtn: 'Pin',
        noNotesYet: 'No notes yet — pin your first moment above.',
        subsHeading: 'Subscriptions',
        subsSub: 'Followed channels in calm focus',
        libraryHeading: 'Library',
        librarySub: 'Saved, Watch History, Liked videos & Queue',
        tabSaved: 'Saved',
        tabHistory: 'History',
        tabLiked: 'Liked',
        navHome: 'Home',
        navSubs: 'Subs',
        navLibraryShort: 'Library',
        navQueueShort: 'Queue',
        navSearch: 'Search',
        openBtn: 'Play',
        searchPlaceholder: 'Search videos or paste any YouTube URL...',
        searchOnYt: 'Search on YouTube', searchActionBtn: 'Search', connectSearchKeyBtn: 'Connect YouTube Search Key', accountsModalTitle: 'Your WAMEED Accounts', accountsModalSub: 'Each account keeps its own watch history, subscriptions & library', addAccountHeading: 'Add or Link Another YouTube Account', importHistoryBtn: 'Import YouTube History (JSON)', addAccountSubmit: 'Add & Switch',
        settingsWindowTitle: 'WAMEED Full Settings',
        settingsWindowSub: 'Customize appearance, glass transparency, playback, data & privacy',
        ccHeader: 'WAMEED Quick Control Panel',
        ccVol: 'Volume',
        ccBright: 'Brightness',
        ccAlpha: 'Opacity',
        ccFocusLabel: 'Focus Mode',
        urlModalTitle: 'Play Any YouTube Link',
        urlModalSub: 'Fetches video title & channel inside WAMEED player',
        cancel: 'Cancel',
        playNow: 'Play Now',
        catAll: 'All',
        catDoc: 'Documentaries',
        catCulture: 'Cinema & Culture',
        catScience: 'Science & Tech',
        catCalm: '4K Nature',
        catCustom: 'Your Links',
        primaryRole: 'Primary',
        secondaryRole: 'Secondary',
        channelVerified: 'Connected Channel',
        videosCount: 'videos',
        allSubscribed: 'All Channels',
        emptyList: 'No items here yet.',
        toastCopied: 'Copied',
        toastSaved: 'Saved',
        toastUnsaved: 'Removed from Saved',
        toastAddedQueue: 'Added to Queue',
        toastUrlLoaded: 'Playing from YouTube',
        toastInvalidUrl: 'Enter a valid YouTube link',
        toastLocked: 'Player touch locked',
        toastUnlocked: 'Player unlocked',
        toastFocusOn: 'Focus mode enabled',
        toastFocusOff: 'Focus mode off',
        toastSleepSet: 'Sleep timer:',
        toastSleepOff: 'Sleep timer off',
        toastHistoryCleared: 'Watch history cleared',
        toastAbA: 'Loop start point (A) set',
        toastAbB: 'A-B segment loop active',
        toastAbOff: 'A-B loop cleared',
        minutes: 'min',
        pausedLabel: 'Stopped',
        sleepTimer: 'Sleep Timer'
      }
    };

    const BRAND_COLORS = [
      { hex: '#162238', role: 'primary', nameAr: 'كحلي ملكي عميق', nameEn: 'Royal Midnight Navy' },
      { hex: '#B8965A', role: 'primary', nameAr: 'ذهبي عتيق مطفأ', nameEn: 'Brushed Antique Gold' },
      { hex: '#2B3B55', role: 'primary', nameAr: 'أردوازي ليلي', nameEn: 'Deep Slate Indigo' },
      { hex: '#7D6342', role: 'secondary', nameAr: 'برونزي دافئ', nameEn: 'Muted Bronze' },
      { hex: '#3F4E4A', role: 'secondary', nameAr: 'زيتي رمادي هادئ', nameEn: 'Smoked Sage' },
      { hex: '#46384B', role: 'secondary', nameAr: 'عنّابي داكن مطفأ', nameEn: 'Velvet Plum-Slate' },
      { hex: '#C8BFA8', role: 'secondary', nameAr: 'رملي شاحب', nameEn: 'Warm Sandstone' },
      { hex: '#5D697A', role: 'secondary', nameAr: 'رمادي فولاذي', nameEn: 'Cool Pewter' }
    ];

    const SHORTS_FEED = [
      { id: 'EngW7tLk6R8', titleAr: 'مشهد طبيعة سينمائي 4K — شورت سريع', titleEn: 'Cinematic 4K Nature Short', channel: 'Nature 4K', channelShort: 'N4', likes: 18400 },
      { id: 'LXb3EKWsInQ', titleAr: 'كوستاريكا بدقة 4K HDR — لحظات هادئة', titleEn: 'Costa Rica 4K HDR Moments', channel: 'Jacob + Katie Schwarz', channelShort: 'JK', likes: 42100 },
      { id: 'aqz-KE-bpKQ', titleAr: 'لقطة رسوم متحركة 60fps 4K', titleEn: '60fps 4K Open Animation Clip', channel: 'Blender Foundation', channelShort: 'BF', likes: 29500 },
      { id: 'AxK14BGo6iQ', titleAr: 'الدحيح — لمحة عن سينما كريستوفر نولان', titleEn: 'Al-Daheeh — Nolan Cinema Highlight', channel: 'الدحيح — New Media Academy', channelShort: 'دح', likes: 64300 },
      { id: 'HuUfEF4JIpM', titleAr: 'جو حطاب — لقطة من مملكة البتراء', titleEn: 'Joe HaTTab — Petra Clip', channel: 'Joe HaTTab — جو حطاب', channelShort: 'جو', likes: 51200 },
      { id: 'uORv-ePaiEk', titleAr: 'نظرة سريعة تقنية — فيصل السيف', titleEn: 'Quick Tech Look — Faisal Al-Saif', channel: 'فيصل السيف — UTD Saudi', channelShort: 'في', likes: 33800 }
    ];

    const CAT_ACCENTS = {
      documentaries: '#162238',
      culture: '#162238',
      science: '#2B3B55',
      calm: '#7D6342',
      custom: '#162238'
    };

    const INITIAL_VIDEOS = [
      { id: 'AxK14BGo6iQ', titleAr: 'الدحيح | كريستوفر نولان.. مهندس الحقيقة والوهم؟', titleEn: 'Al-Daheeh | Christopher Nolan: Architect of Reality & Illusion?', channel: 'الدحيح — New Media Academy', channelShort: 'دح', category: 'culture', duration: '4K / HD', publishedAr: 'يوتيوب • حلقة كاملة', publishedEn: 'YouTube • Full Episode' },
      { id: 'jdZLKm9iB1Y', titleAr: 'الوجوه المتعددة للأرض | أكثر من ساعة من الطبيعة بدقة 4K', titleEn: 'The Many Faces Of Earth | 1+ Hour Of Nature In 4K | BBC Earth Relax', channel: 'BBC Earth', channelShort: 'BE', category: 'calm', duration: '4K UHD', publishedAr: 'يوتيوب • استرخاء 4K', publishedEn: 'YouTube • 4K Relax' },
      { id: 'rN5f72lhJz8', titleAr: 'هندسة الأرض: حلول خيال علمي لمشاكل الكوكب | وثائقي 4K', titleEn: 'ENGINEERING EARTH: Sci-fi Solutions to Earth\'s Problems | 4K Documentary', channel: '4K Documentary', channelShort: 'EE', category: 'science', duration: '4K DOC', publishedAr: 'يوتيوب • وثائقي علمي', publishedEn: 'YouTube • Science Doc' },
      { id: 'SpkDA5qXUaw', titleAr: 'الدحيح | حرسوا عرش السلطان قروناً فقصف ثكناتهم بالمدافع', titleEn: 'Al-Daheeh | They Guarded the Sultan\'s Throne for Centuries', channel: 'الدحيح — New Media Academy', channelShort: 'دح', category: 'documentaries', duration: 'HD', publishedAr: 'يوتيوب • تاريخ ووثائقي', publishedEn: 'YouTube • History' },
      { id: 'PPJ6NJkmDAo', titleAr: 'ما مدى سهولة سرقة 10,000 دولار من هاتف مقفل؟ — فيريتاسيوم', titleEn: 'How easy is it to steal $10,000 from a locked phone?', channel: 'Veritasium', channelShort: 'VE', category: 'science', duration: 'HD', publishedAr: 'يوتيوب • أمن وتقنية', publishedEn: 'YouTube • Security & Tech' },
      { id: 'jtjdBseBKJ4', titleAr: 'أروع أماكن الطبيعة على كوكب الأرض | وثائقي 4K', titleEn: 'The Most Amazing Places of Nature | 4K Documentary', channel: 'Nature 4K', channelShort: 'N4', category: 'documentaries', duration: '4K UHD', publishedAr: 'يوتيوب • وثائقي طبيعة', publishedEn: 'YouTube • Nature Doc' },
      { id: 'bz0NUSHn-TU', titleAr: 'كيف أخضع موظف حكومي واحد ثمانية رؤساء أمريكيين لإرادته على مدار 48 عاماً', titleEn: 'How One Official Controlled Eight US Presidents for 48 Years', channel: 'الدحيح — New Media Academy', channelShort: 'دح', category: 'documentaries', duration: 'HD', publishedAr: 'يوتيوب • وثائقي سياسي', publishedEn: 'YouTube • Documentary' },
      { id: 'JhHMJCUmq28', titleAr: 'الحواسيب الكمومية ببساطة — حدود التكنولوجيا البشرية', titleEn: 'Quantum Computers Explained – Limits of Human Technology', channel: 'Kurzgesagt – In a Nutshell', channelShort: 'KG', category: 'science', duration: 'HD', publishedAr: 'يوتيوب • علوم مبسطة', publishedEn: 'YouTube • Science Explained' },
      { id: 'pJxeyK7it0o', titleAr: 'مشاهد طبيعية خلابة بدقة 4K | BBC Earth', titleEn: 'Breathtaking Nature in 4K | BBC Earth', channel: 'BBC Earth', channelShort: 'BE', category: 'calm', duration: '4K UHD', publishedAr: 'يوتيوب • مشاهد هادئة', publishedEn: 'YouTube • 4K Visuals' },
      { id: 'hdTdev3GVCw', titleAr: 'كيف تفهم نفسك | بودكاست فنجان — إذاعة ثمانية', titleEn: 'How to Understand Yourself | Finjan Podcast (Thmanyah)', channel: 'إذاعة ثمانية', channelShort: 'ثم', category: 'culture', duration: 'HD', publishedAr: 'يوتيوب • بودكاست فنجان', publishedEn: 'YouTube • Podcast' },
      { id: 'UjXvq_YyeZ0', titleAr: 'أين المعنى في هذه الحياة | بودكاست فنجان', titleEn: 'Where Is Meaning in Life? | Finjan Podcast', channel: 'إذاعة ثمانية', channelShort: 'ثم', category: 'culture', duration: '49:08', publishedAr: 'يوتيوب • بودكاست فنجان', publishedEn: 'YouTube • Podcast' },
      { id: 'pJ0auP7dbcY', titleAr: 'كيف تنجح العلاقات مع ياسر الحزيمي | بودكاست فنجان', titleEn: 'How Relationships Succeed with Yasser Al-Hazimi | Finjan', channel: 'إذاعة ثمانية', channelShort: 'ثم', category: 'culture', duration: 'HD', publishedAr: 'يوتيوب • الأكثر مشاهدة', publishedEn: 'YouTube • Most Viewed' },
      { id: 'HuUfEF4JIpM', titleAr: '7 أيام داخل مملكة البتراء المفقودة | جو حطاب', titleEn: '7 Days Inside Petra\'s Lost Arab Kingdom | Joe HaTTab', channel: 'Joe HaTTab — جو حطاب', channelShort: 'جو', category: 'documentaries', duration: '20:04', publishedAr: 'يوتيوب • سفر واستكشاف', publishedEn: 'YouTube • Travel' },
      { id: 'wLpVYZdRItc', titleAr: 'تحدي عمر فاروق وجو حطاب في كرفان أجمل شتاء في العالم', titleEn: 'Omar Farooq & Joe HaTTab 7 Emirates Caravan Challenge', channel: 'عمر فاروق Omar Farooq', channelShort: 'عم', category: 'culture', duration: 'HD', publishedAr: 'يوتيوب • رحلات وتحدي', publishedEn: 'YouTube • Adventure' },
      { id: 'uORv-ePaiEk', titleAr: 'المراجعة الكاملة لوحش سامسونج Galaxy S26 Ultra | فيصل السيف', titleEn: 'Samsung Galaxy S26 Ultra Full Review | Faisal Al-Saif', channel: 'فيصل السيف — UTD Saudi', channelShort: 'في', category: 'science', duration: '4K', publishedAr: 'يوتيوب • مراجعة تقنية', publishedEn: 'YouTube • Tech Review' },
      { id: '7KYMVAktb4k', titleAr: 'مراجعة تقنية: لوحي Galaxy Tab S10 Lite وتقنيات ذكية | فيصل السيف', titleEn: 'Galaxy Tab S10 Lite & Smart Tech Review | Faisal Al-Saif', channel: 'فيصل السيف — UTD Saudi', channelShort: 'في', category: 'science', duration: '4K', publishedAr: 'يوتيوب • تقنية ومراجعات', publishedEn: 'YouTube • Tech' },
      { id: 'kBovjpSMigk', titleAr: 'الفيلم الوثائقي: رحلة إلى حافة الكون | ناشونال جيوغرافيك', titleEn: 'Journey to the Edge of the Universe | National Geographic', channel: 'National Geographic', channelShort: 'NG', category: 'documentaries', duration: 'HD', publishedAr: 'يوتيوب • وثائقي الفضاء', publishedEn: 'YouTube • Space Doc' },
      { id: 'ugJB5haR0SE', titleAr: 'المحيطات مع ديفيد أتينبورو | وثائقي كامل 4K', titleEn: 'Ocean with David Attenborough (Full Documentary 4K)', channel: 'National Geographic', channelShort: 'NG', category: 'calm', duration: '4K UHD', publishedAr: 'يوتيوب • وثائقي محيطات', publishedEn: 'YouTube • 4K Ocean' },
      { id: 'MKdlLz15cJ4', titleAr: 'الدحيح | نفس النجوم وحكايات مختلفة.. كيف قرأت الحضارات القديمة السماء؟', titleEn: 'Al-Daheeh | Same Stars, Different Stories: Ancient Skies', channel: 'الدحيح — New Media Academy', channelShort: 'دح', category: 'culture', duration: 'HD', publishedAr: 'يوتيوب • تاريخ وفلك', publishedEn: 'YouTube • History & Astronomy' },
      { id: '8n3UH7XOu8k', titleAr: 'الدحيح | كيف نجح أحمد زويل في تجميد الزمن؟ (الفيمتوثانية)', titleEn: 'Al-Daheeh | How Ahmed Zewail Froze Time (Femtosecond)', channel: 'الدحيح — New Media Academy', channelShort: 'دح', category: 'science', duration: 'HD', publishedAr: 'يوتيوب • علوم ونوبل', publishedEn: 'YouTube • Science' },
      { id: 'pPFg52YBek0', titleAr: 'الدحيح | استقلال أمريكا وحكاية الثورة الأمريكية', titleEn: 'Al-Daheeh | The Story of the American Revolution', channel: 'الدحيح — New Media Academy', channelShort: 'دح', category: 'documentaries', duration: 'HD', publishedAr: 'يوتيوب • تاريخ عالمي', publishedEn: 'YouTube • World History' },
      { id: 'lXobxamMTk8', titleAr: 'وثائقي | المخاوف من الذكاء الاصطناعي — وثائقية دي دبليو', titleEn: 'Documentary | Fears of Artificial Intelligence | DW Arabic', channel: 'وثائقية دي دبليو — DW', channelShort: 'DW', category: 'science', duration: 'HD', publishedAr: 'يوتيوب • ذكاء اصطناعي', publishedEn: 'YouTube • AI Documentary' },
      { id: 'CFcqS86MRjI', titleAr: 'الشرح الشامل لبناء وكلاء الذكاء الاصطناعي (AI Agents)', titleEn: 'Complete Guide to Building AI Agents', channel: 'تقنية الذكاء الاصطناعي', channelShort: 'AI', category: 'science', duration: 'HD', publishedAr: 'يوتيوب • برمجة وذكاء اصطناعي', publishedEn: 'YouTube • AI Course' },
      { id: 'Sbjz_fk6ju8', titleAr: 'شرح أخطر 13 ورقة علمية في مجال الذكاء الاصطناعي', titleEn: '13 Most Important AI Research Papers Explained', channel: 'علوم الذكاء الاصطناعي', channelShort: 'AI', category: 'science', duration: '31:30', publishedAr: 'يوتيوب • أبحاث الذكاء الاصطناعي', publishedEn: 'YouTube • AI Research' },
      { id: 'TeSoavlK3Ac', titleAr: 'المونديال.. كرة قدم وأكثر | وثائقيات سكاي الرياضية', titleEn: 'The World Cup: Football and More | Sky Documentary', channel: 'وثائقيات سكاي', channelShort: 'سك', category: 'documentaries', duration: 'HD', publishedAr: 'يوتيوب • كرة القدم', publishedEn: 'YouTube • Football' },
      { id: 'KDe5kfdaVZM', titleAr: 'وثائقي دوري أبطال أوروبا 2019 | أعظم نسخة في التاريخ', titleEn: '2019 Champions League Documentary | The Greatest Edition', channel: 'كرة القدم الوثائقية', channelShort: 'كر', category: 'documentaries', duration: 'HD', publishedAr: 'يوتيوب • دوري الأبطال', publishedEn: 'YouTube • Football Doc' },
      { id: '7TZcKoKIDFc', titleAr: 'تويوتا لاندكروزر 4.0L تجربة قيادة من منظور السائق POV', titleEn: 'Toyota Land Cruiser 4.0L POV Driving Review', channel: 'Cars Time — وقت السيارات', channelShort: 'سي', category: 'documentaries', duration: '4K', publishedAr: 'يوتيوب • سيارات وتجارب قيادة', publishedEn: 'YouTube • Cars POV' },
      { id: 'k6-a2bcLPTg', titleAr: 'تجربة قيادة تفصيلية لسيارة 212 T01 للطرق الوعرة | عرب جي تي', titleEn: '212 T01 Off-Road Full Driving Review | ArabGT', channel: 'ArabGT — عرب جي تي', channelShort: 'GT', category: 'documentaries', duration: '4K', publishedAr: 'يوتيوب • سيارات وبر', publishedEn: 'YouTube • Cars Review' }
    ];

    const QUALITY_LEVELS = [
      { code: 'default', labelAr: '4K تلقائي', labelEn: '4K Auto' },
      { code: 'hd2160', labelAr: '2160p', labelEn: '2160p' },
      { code: 'hd1440', labelAr: '1440p', labelEn: '1440p' },
      { code: 'hd1080', labelAr: '1080p', labelEn: '1080p' },
      { code: 'hd720', labelAr: '720p', labelEn: '720p' }
    ];
    const SPEED_LEVELS = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];
    const AUDIO_PROFILES = [
      { id: 'balanced', ar: 'متوازن', en: 'Balanced' },
      { id: 'cinema', ar: 'سينمائي', en: 'Cinema' },
      { id: 'voice', ar: 'وضوح الصوت', en: 'Voice Clear' },
      { id: 'night', ar: 'ليلي هادئ', en: 'Calm Night' }
    ];

    const state = {
      lang: 'ar',
      theme: 'dark',
      activeView: 'home',
      activeSettingsTab: 'general',
      selectedCategory: 'all',
      searchQuery: '',
      videos: [...INITIAL_VIDEOS],
      currentVideoId: null,
      isMiniPlayer: false,
      isAudioMode: false,
      isTheater: false,
      isAmbient: true,
      isFocusMode: false,
      isLocked: false,
      isZoomFill: false,
      isLoop: false,
      isCaptions: false,
      isPlaying: false,
      volume: 85,
      brightness: 100,
      /* User-controllable Glass & Motion */
      glassAlpha: 0.56,
      glassBlur: 30,
      cardRadius: 28,
      waterScale: 1.16,
      gestureSensitivity: 2.0,
      /* Detailed YouTube-style Preferences */
      autoplayNext: true,
      bgPlayPolicy: 'always',
      autoPip: true,
      dataSaver: false,
      pauseHistory: false,
      breakReminderMin: 45,
      skipIntros: true,
      hideShorts: true,
      adShield: true,
      audioProfile: 'balanced',
      playbackSpeed: 1.0,
      qualityIdx: 0, liveQualityCode: 'auto', availableQualities: [], captionTracks: [], activeCaptionLang: '',
      abLoopA: null,
      abLoopB: null,
      sleepMinutes: 0,
      sleepTimerHandle: null,
      sleepRemainingSec: 0,
      sessionSeconds: 0,
      libraryTab: 'saved',
      selectedSubChannel: 'all',
      savedIds: ['AxK14BGo6iQ', 'jdZLKm9iB1Y'],
      historyIds: ['AxK14BGo6iQ'],
      likedIds: ['rN5f72lhJz8'],
      queueIds: ['JhHMJCUmq28', 'PPJ6NJkmDAo'],
      subscribedChannels: ['الدحيح — New Media Academy', 'BBC Earth', 'Veritasium'],
      notesByVideo: {},
      searchFilter: 'all',
      liveSearchResults: [],
      isSearchingLive: false,
      recentSearches: ['الدحيح', 'وثائقي 4K', 'Veritasium'],
      accounts: [
        {
          id: 'acc_personal',
          name: 'الحساب الشخصي',
          email: 'personal@youtube.com',
          color: 'linear-gradient(135deg, #162238, #2B3B55)',
          apiKey: '',
          savedIds: ['AxK14BGo6iQ', 'jdZLKm9iB1Y'],
          likedIds: ['rN5f72lhJz8'],
          queueIds: ['JhHMJCUmq28', 'PPJ6NJkmDAo'],
          historyIds: ['AxK14BGo6iQ', 'SpkDA5qXUaw'],
          subscribedChannels: ['الدحيح — New Media Academy', 'BBC Earth', 'Veritasium'],
          notesByVideo: {}
        },
        {
          id: 'acc_study',
          name: 'حساب التعلّم والتقنية',
          email: 'study@youtube.com',
          color: 'linear-gradient(135deg, #162238, #2B3B55)',
          apiKey: '',
          savedIds: ['JhHMJCUmq28', 'PPJ6NJkmDAo'],
          likedIds: ['JhHMJCUmq28'],
          queueIds: ['rN5f72lhJz8'],
          historyIds: ['JhHMJCUmq28'],
          subscribedChannels: ['Kurzgesagt – In a Nutshell', 'Veritasium', '4K Documentary'],
          notesByVideo: {}
        }
      ],
      activeAccountId: 'acc_personal',
      ytApiKey: '',
      oauthClientId: '',
      oauthAccessToken: '',
      googleProfile: null,
      continueMap: {},
      shortsIndex: 0,
      dislikedIds: [],
      commentSort: 'top',
      commentsByVideo: {}
    };

    function syncActiveAccountToList() {
      const acc = state.accounts.find(a => a.id === state.activeAccountId);
      if (!acc) return;
      acc.savedIds = [...state.savedIds];
      acc.likedIds = [...state.likedIds];
      acc.queueIds = [...state.queueIds];
      acc.historyIds = [...state.historyIds];
      acc.subscribedChannels = [...state.subscribedChannels];
      acc.notesByVideo = JSON.parse(JSON.stringify(state.notesByVideo || {}));
      if (state.ytApiKey) acc.apiKey = state.ytApiKey;
    }

    function switchAccount(accountId) {
      syncActiveAccountToList();
      const target = state.accounts.find(a => a.id === accountId);
      if (!target) return;
      state.activeAccountId = target.id;
      state.savedIds = [...(target.savedIds || [])];
      state.likedIds = [...(target.likedIds || [])];
      state.queueIds = [...(target.queueIds || [])];
      state.historyIds = [...(target.historyIds || [])];
      state.subscribedChannels = [...(target.subscribedChannels || [])];
      state.notesByVideo = JSON.parse(JSON.stringify(target.notesByVideo || {}));
      if (target.apiKey) state.ytApiKey = target.apiKey;
      savePrefs();
      renderAll(false);
      renderAccountModal();
      if (!document.getElementById('settingsWindowOverlay').classList.contains('hidden')) renderSettingsWindow();
      showToast(`${state.lang === 'ar' ? 'تم التبديل إلى:' : 'Switched to:'} ${target.name}`);
    }

    function loadPrefs() {
      const defaults = {
        blockShorts: false, bookmarks: {}, watchMinutesByDay: {}, dailyGoalMins: 60,
        videoFilter: 'normal', videoBrightness: 100, videoContrast: 100,
        realGoogleAccounts: [], activeRealAccId: null, googleProfile: null,
        oauthClientId: '', playbackPositions: {},
        studyData: { flashcards: [], quizStats: { total: 0, correct: 0 }, weakTopics: [], savedNotes: [] }
      };
      Object.keys(defaults).forEach(k => { if (!(k in state)) state[k] = defaults[k]; });
      try {
        const raw = localStorage.getItem('shafaq_official_v3');
        if (!raw) return;
        const p = JSON.parse(raw);
        Object.keys(p).forEach(k => { state[k] = p[k]; });
        const acc = state.accounts.find(a => a.id === state.activeAccountId);
        if (acc) {
          state.savedIds = [...(acc.savedIds || state.savedIds)];
          state.likedIds = [...(acc.likedIds || state.likedIds)];
          state.queueIds = [...(acc.queueIds || state.queueIds)];
          state.historyIds = [...(acc.historyIds || state.historyIds)];
          state.subscribedChannels = [...(acc.subscribedChannels || state.subscribedChannels)];
          state.notesByVideo = JSON.parse(JSON.stringify(acc.notesByVideo || state.notesByVideo || {}));
        }
      } catch (e) {
        console.warn('WAMEED loadPrefs recovery:', e);
      }
    }

    function savePrefs() {
      syncActiveAccountToList();
      try {
        const payload = {
          lang: state.lang, theme: state.theme, glassAlpha: state.glassAlpha, glassBlur: state.glassBlur,
          cardRadius: state.cardRadius, waterScale: state.waterScale, gestureSensitivity: state.gestureSensitivity,
          autoplayNext: state.autoplayNext, bgPlayPolicy: state.bgPlayPolicy, autoPip: state.autoPip,
          dataSaver: state.dataSaver, pauseHistory: state.pauseHistory, breakReminderMin: state.breakReminderMin,
          skipIntros: state.skipIntros, hideShorts: state.hideShorts, adShield: state.adShield,
          audioProfile: state.audioProfile, savedIds: state.savedIds, historyIds: state.historyIds,
          likedIds: state.likedIds, queueIds: state.queueIds, subscribedChannels: state.subscribedChannels,
          notesByVideo: state.notesByVideo, accounts: state.accounts, activeAccountId: state.activeAccountId,
          ytApiKey: state.ytApiKey, recentSearches: state.recentSearches, commentsByVideo: state.commentsByVideo,
          dislikedIds: state.dislikedIds,
          blockShorts: Boolean(state.blockShorts),
          bookmarks: state.bookmarks || {},
          watchMinutesByDay: state.watchMinutesByDay || {},
          dailyGoalMins: Number(state.dailyGoalMins || 60),
          videoFilter: state.videoFilter || 'normal',
          videoBrightness: Number(state.videoBrightness || 100),
          videoContrast: Number(state.videoContrast || 100),
          realGoogleAccounts: Array.isArray(state.realGoogleAccounts) ? state.realGoogleAccounts : [],
          activeRealAccId: state.activeRealAccId || null,
          googleProfile: state.googleProfile || null,
          oauthClientId: state.oauthClientId || '',
          playbackPositions: state.playbackPositions || {},
          studyData: state.studyData || { flashcards: [], quizStats: { total: 0, correct: 0 }, weakTopics: [], savedNotes: [] }
        };
        localStorage.setItem('shafaq_official_v3', JSON.stringify(payload));
      } catch (e) {
        if (typeof showToast === 'function') showToast('تنبيه: مساحة التخزين المحلي ممتلئة — احذف بعض السجل أو صدّر نسخة احتياطية');
      }
    }

    /* Apple-Style Draggable Liquid-Glass Droplet Toggle Switch Engine */
    function bindDraggableSwitch(el, initialOn, onCommit) {
      if (!el) return;
      const thumb = el.querySelector('.water-switch-thumb');
      let isOn = !!initialOn;
      let dragging = false, startX = 0, startTx = 0, curTx = 0, moved = false;
      const MAX_TX = 20;

      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        dragging = true;
        moved = false;
        startX = e.clientX;
        startTx = isOn ? MAX_TX : 0;
        curTx = startTx;
        el.setPointerCapture(e.pointerId);
        el.classList.add('dragging');
        if (thumb) thumb.style.transform = `translateX(${curTx}px)`;
      });

      el.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        curTx = Math.max(0, Math.min(MAX_TX, startTx + dx));
        if (thumb) thumb.style.transform = `translateX(${curTx}px)`;
        el.classList.toggle('on', curTx >= MAX_TX / 2);
      });

      const finish = () => {
        if (!dragging) return;
        dragging = false;
        el.classList.remove('dragging');
        if (thumb) thumb.style.transform = '';
        const nextOn = moved ? (curTx >= MAX_TX / 2) : !isOn;
        isOn = nextOn;
        el.classList.toggle('on', isOn);
        onCommit(isOn);
      };

      el.addEventListener('pointerup', finish);
      el.addEventListener('pointercancel', finish);
    }

    function t(k) { return (I18N[state.lang] && I18N[state.lang][k]) || k; }
    function getVideoTitle(v) { return state.lang === 'ar' ? (v.titleAr || v.titleEn) : (v.titleEn || v.titleAr); }
    function getVideoPublished(v) { return state.lang === 'ar' ? (v.publishedAr || v.publishedEn) : (v.publishedEn || v.publishedAr); }
    function getCategoryLabel(cat) {
      const m = { all: 'catAll', documentaries: 'catDoc', culture: 'catCulture', science: 'catScience', calm: 'catCalm', custom: 'catCustom' };
      return t(m[cat] || 'catAll');
    }
    function formatTime(sec) {
      if (!sec || isNaN(sec) || sec < 0) return '0:00';
      const total = Math.floor(sec);
      const h = Math.floor(total / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = String(total % 60).padStart(2, '0');
      return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
    }
    function parseYouTubeId(input) {
      if (!input) return null;
      const tr = input.trim();
      if (/^[a-zA-Z0-9_-]{11}$/.test(tr)) return tr;
      const regs = [/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/, /[?&]v=([a-zA-Z0-9_-]{11})/];
      for (const r of regs) { const m = tr.match(r); if (m && m[1]) return m[1]; }
      return null;
    }
    function getThumbUrl(id) { return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }

    // V41: Cohesive Lucide-style inline SVG icon registry (Zero-Emoji)
    const WM_SVG_PATHS = {
      check: '<path d="M20 6 9 17l-5-5"/>',
      zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
      timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
      play: '<polygon points="6 3 20 12 6 21 6 3" fill="currentColor" stroke="none"/>',
      thumb: '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
      grad: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
      ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
      bellOff: '<path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><line x1="2" x2="22" y1="2" y2="22"/>',
      lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
      moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
      refresh: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
      sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
      contrast: '<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z" fill="currentColor" stroke="none"/>',
      users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
      save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      dot: '<circle cx="12" cy="12" r="7" fill="currentColor" stroke="none"/>',
      arrowUpRight: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
      volumeX: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
      chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      send: '<line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
      coffee: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
      bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
      plus: '<line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/>'
    };
    window.wmIcon = function(name, extraClass = '') {
      const p = WM_SVG_PATHS[name] || WM_SVG_PATHS.zap;
      return `<span class="wm-ico ${extraClass}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span>`;
    };

    function escapeHtml(str) { return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
    function showToast(msg) {
      const c = document.getElementById('toastContainer');
      const d = document.createElement('div');
      d.className = 'glass-strong px-5 py-2.5 rounded-full text-xs font-semibold t-primary flex items-center gap-2 transition-all duration-300';
      d.innerHTML = `<span class="w-2 h-2 rounded-full bg-[#B8965A]"></span><span>${escapeHtml(msg)}</span>`;
      c.innerHTML = ''; c.appendChild(d);
      setTimeout(() => { d.style.opacity = '0'; setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 250); }, 2200);
    }
    function copyText(txt) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => showToast(t('toastCopied'))).catch(() => fallbackCopy(txt));
      else fallbackCopy(txt);
    }
    function fallbackCopy(txt) {
      const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); showToast(t('toastCopied')); } catch (e) {} document.body.removeChild(ta);
    }
    function refreshIcons() { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); }

    /* Live Glass CSS Variables Applier */
    function applyGlassVars() {
      const root = document.documentElement.style;
      root.setProperty('--glass-alpha', state.glassAlpha.toFixed(2));
      root.setProperty('--glass-blur', `${Math.round(state.glassBlur)}px`);
      root.setProperty('--card-radius', `${Math.round(state.cardRadius)}px`);
      root.setProperty('--water-scale', state.waterScale.toFixed(2));
      const alphaPct = Math.round(((state.glassAlpha - 0.18) / (0.92 - 0.18)) * 100);
      const fill = document.getElementById('ccAlphaFill');
      if (fill) fill.style.height = `${Math.max(10, Math.min(100, alphaPct))}%`;
    }

    /* Lightweight 60fps Specular Glint + Liquid Wave on Every Interactive Element */
    function spawnLiquidWave(el, x, y) {
      const r = el.getBoundingClientRect();
      const w = document.createElement('span');
      w.className = 'liquid-wave';
      w.style.left = `${x - r.left}px`;
      w.style.top = `${y - r.top}px`;
      el.appendChild(w);
      setTimeout(() => { if (w.parentNode) w.parentNode.removeChild(w); }, 380);
    }

    function initGlobalWaterPhysics() {
      document.addEventListener('pointermove', (e) => {
        const card = e.target.closest('.water-card');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }, { passive: true });

      document.addEventListener('pointerdown', (e) => {
        const target = e.target.closest('.water-pill, .brand-btn, .water-card, .cc-circle, .dock-tab');
        if (!target) return;
        spawnLiquidWave(target, e.clientX, e.clientY);
      }, { passive: true });
    }

    /* =====================================================================
       CUSTOM WAMEED VIDEO PLAYER ENGINE (YouTube Embedded Engine, controls: 0)
       ===================================================================== */
    let ytApiReady = false, ytPlayer = null, playerHostEl = null, mountedVideoId = null, progressInterval = null, hudAutoHideTimer = null, isScrubbing = false, pendingContainerId = null;

    const QUALITY_CODE_LABELS = {
      highres: { ar: '4K 2160p', en: '4K 2160p' },
      hd2160: { ar: '4K 2160p', en: '4K 2160p' },
      hd1440: { ar: '2K 1440p', en: '2K 1440p' },
      hd1080: { ar: '1080p HD', en: '1080p HD' },
      hd720: { ar: '720p HD', en: '720p HD' },
      large: { ar: '480p', en: '480p' },
      medium: { ar: '360p', en: '360p' },
      small: { ar: '240p', en: '240p' },
      tiny: { ar: '144p', en: '144p' },
      auto: { ar: 'تلقائي', en: 'Auto' },
      default: { ar: 'تلقائي', en: 'Auto' }
    };

    function setBuffering(isBuf) {
      const ov = document.getElementById('playerBufferingOverlay');
      if (ov) ov.classList.toggle('hidden', !isBuf);
    }

    function syncRealPlayerCapabilities() {
      if (!ytPlayer) return;
      try {
        if (typeof ytPlayer.getAvailableQualityLevels === 'function') {
          const levels = ytPlayer.getAvailableQualityLevels() || [];
          state.availableQualities = levels.filter(Boolean);
        }
        if (typeof ytPlayer.getPlaybackQuality === 'function') {
          const curQ = ytPlayer.getPlaybackQuality();
          if (curQ) state.liveQualityCode = curQ;
        }
        if (typeof ytPlayer.getOption === 'function') {
          const tracks = ytPlayer.getOption('captions', 'tracklist');
          if (Array.isArray(tracks)) state.captionTracks = tracks;
        }
        updateQualityAndCaptionUI();
      } catch (e) {}
    }

    function updateQualityAndCaptionUI() {
      const qPill = document.getElementById('hudQualityPill');
      if (qPill) {
        const chosen = QUALITY_LEVELS[state.qualityIdx];
        const liveMeta = QUALITY_CODE_LABELS[state.liveQualityCode];
        if (chosen && chosen.code !== 'default') {
          qPill.textContent = state.lang === 'ar' ? chosen.labelAr : chosen.labelEn;
        } else if (liveMeta && state.liveQualityCode !== 'auto' && state.liveQualityCode !== 'default') {
          qPill.textContent = `${liveMeta[state.lang]} (${state.lang === 'ar' ? 'تلقائي' : 'Auto'})`;
        } else {
          qPill.textContent = state.lang === 'ar' ? 'تلقائي' : 'Auto';
        }
      }
      const ccBtn = document.getElementById('hudCcBtn');
      if (ccBtn) ccBtn.classList.toggle('bg-[#162238]', state.isCaptions);

      const capWrap = document.getElementById('sheetCaptionPills');
      if (capWrap) {
        const isAr = state.lang === 'ar';
        const items = [{ code: '', name: isAr ? 'إيقاف' : 'Off' }];
        if (state.captionTracks && state.captionTracks.length) {
          state.captionTracks.slice(0, 5).forEach(tr => {
            if (tr && tr.languageCode) {
              items.push({ code: tr.languageCode, name: tr.displayName || tr.languageName || tr.languageCode.toUpperCase() });
            }
          });
        } else {
          items.push({ code: 'ar', name: isAr ? 'العربية' : 'Arabic' });
          items.push({ code: 'en', name: 'English' });
        }
        capWrap.innerHTML = items.map(it => {
          const active = (!state.isCaptions && it.code === '') || (state.isCaptions && state.activeCaptionLang === it.code);
          return `<button type="button" data-set-cap="${escapeHtml(it.code)}" class="water-pill ${active ? 'active' : ''} px-3 py-1.5 text-xs font-semibold">${escapeHtml(it.name)}</button>`;
        }).join('');
        capWrap.querySelectorAll('[data-set-cap]').forEach(b => b.addEventListener('click', () => {
          setRealCaptions(b.getAttribute('data-set-cap'));
        }));
      }
    }

    function setRealCaptions(langCode) {
      if (!langCode) {
        state.isCaptions = false;
        state.activeCaptionLang = '';
        if (ytPlayer) {
          try {
            ytPlayer.setOption('captions', 'track', {});
            ytPlayer.unloadModule('captions');
          } catch (e) {}
        }
      } else {
        state.isCaptions = true;
        state.activeCaptionLang = langCode;
        if (ytPlayer) {
          try {
            ytPlayer.loadModule('captions');
            ytPlayer.setOption('captions', 'track', { languageCode: langCode });
          } catch (e) {}
        }
      }
      updateQualityAndCaptionUI();
    }

    window.onYouTubeIframeAPIReady = function () {
      ytApiReady = true;
      if (state.currentVideoId && !ytPlayer) {
        mountPlayerInto(pendingContainerId || (state.isMiniPlayer ? 'miniPlayerMount' : 'mainPlayerMount'), true);
      }
    };

    function showHudTemporarily() {
      if (state.isLocked) return;
      const hud = document.getElementById('playerHud');
      if (!hud) return;
      hud.classList.remove('hud-hidden');
      if (hudAutoHideTimer) clearTimeout(hudAutoHideTimer);
      if (state.isPlaying) {
        hudAutoHideTimer = setTimeout(() => {
          if (state.isPlaying && !isScrubbing && document.getElementById('playerSettingsSheet').classList.contains('hidden')) {
            hud.classList.add('hud-hidden');
          }
        }, 3200);
      }
    }

    function toggleHudVisibility() {
      if (state.isLocked) return;
      const hud = document.getElementById('playerHud');
      if (!hud) return;
      window.__wmLastHudToggleAt = performance.now();
      if (hud.classList.contains('hud-hidden')) {
        showHudTemporarily();
      } else {
        if (hudAutoHideTimer) { clearTimeout(hudAutoHideTimer); hudAutoHideTimer = null; }
        hud.classList.add('hud-hidden');
      }
    }

    function startProgressPolling() {
      if (progressInterval) clearInterval(progressInterval);
      progressInterval = setInterval(() => {
        if (!ytPlayer || typeof ytPlayer.getCurrentTime !== 'function' || isScrubbing) return;
        try {
          const cur = ytPlayer.getCurrentTime() || 0;
          const dur = ytPlayer.getDuration() || 0;
          const slider = document.getElementById('seekSlider');
          if (dur > 0 && slider) { slider.max = dur; slider.value = cur; }
          document.getElementById('timeCurrentLabel').textContent = formatTime(cur);
          document.getElementById('timeTotalLabel').textContent = formatTime(dur);
          if (state.currentVideoId && dur > 15 && Math.floor(cur) > 3 && Math.floor(cur) % 5 === 0) {
            const curObj = state.videos.find(x => x.id === state.currentVideoId);
            state.continueMap[state.currentVideoId] = {
              time: Math.floor(cur),
              duration: Math.floor(dur),
              titleAr: curObj ? curObj.titleAr : state.currentVideoId,
              titleEn: curObj ? curObj.titleEn : state.currentVideoId,
              channel: curObj ? curObj.channel : 'YouTube',
              updatedAt: Date.now()
            };
          }
          // A-B Segment Loop check
          if (state.abLoopA !== null && state.abLoopB !== null && cur >= state.abLoopB) {
            ytPlayer.seekTo(state.abLoopA, true);
          }
        } catch (e) {}
      }, 150);
    }

    function syncPlayPauseIcons() {
      const iconName = state.isPlaying ? 'pause' : 'play';
      ['hudPlayPauseIcon', 'miniPlayPauseIcon', 'ccPlayIcon'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.setAttribute('data-lucide', iconName);
      });
      document.querySelectorAll('#audioEqualizer .eq-bar').forEach(b => b.classList.toggle('paused', !state.isPlaying));
      refreshIcons();
    }

    function mountPlayerInto(containerId, forceNew = false) {
      if (!state.currentVideoId) return;
      const target = document.getElementById(containerId);
      if (!target) return;
      if (!playerHostEl) { playerHostEl = document.createElement('div'); playerHostEl.className = 'w-full h-full'; }
      if (playerHostEl.parentNode !== target) { target.innerHTML = ''; target.appendChild(playerHostEl); }

      pendingContainerId = containerId;
      if (ytApiReady && window.YT && window.YT.Player) {
        if (ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
          if (forceNew || mountedVideoId !== state.currentVideoId) {
            mountedVideoId = state.currentVideoId;
            state.captionTracks = [];
            state.availableQualities = [];
            setBuffering(true);
            const __wmResumeSec = (window.WameedResume && typeof window.WameedResume.getResumeSeconds === 'function') ? window.WameedResume.getResumeSeconds(state.currentVideoId) : 0;
            ytPlayer.loadVideoById({ videoId: state.currentVideoId, startSeconds: __wmResumeSec });
            if (__wmResumeSec >= 2 && typeof showToast === 'function') showToast('استئناف المشاهدة من ' + formatTime(__wmResumeSec));
            setTimeout(() => { applyPlayerSettings(); syncRealPlayerCapabilities(); }, 220);
          }
        } else {
          playerHostEl.innerHTML = '<div id="shafaqYtInner" class="w-full h-full"></div>';
          mountedVideoId = state.currentVideoId;
          setBuffering(true);
          const pVars = {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            iv_load_policy: 3,
            cc_load_policy: 0,
            enablejsapi: 1,
            start: (window.WameedResume && typeof window.WameedResume.getResumeSeconds === 'function') ? window.WameedResume.getResumeSeconds(state.currentVideoId) : 0
          };
          if (window.location && /^https?:/.test(window.location.origin)) {
            pVars.origin = window.location.origin;
          }
          const fb = document.getElementById('playerEmbedFallback');
          if (fb) fb.classList.add('hidden');
          ytPlayer = new window.YT.Player('shafaqYtInner', {
            host: 'https://www.youtube.com',
            videoId: state.currentVideoId,
            width: '100%',
            height: '100%',
            playerVars: pVars,
            events: {
              onError: (ev) => {
                setBuffering(false);
                const fbEl = document.getElementById('playerEmbedFallback');
                const lnk = document.getElementById('fallbackOpenYtLink');
                if (lnk && state.currentVideoId) lnk.href = `https://www.youtube.com/watch?v=${state.currentVideoId}`;
                if (fbEl) fbEl.classList.remove('hidden');
                refreshIcons();
              },
              onReady: () => {
                state.isPlaying = true;
                setBuffering(false);
                applyPlayerSettings();
                if (!state.isCaptions) { try { ytPlayer.unloadModule('captions'); } catch (e) {} }
                startProgressPolling();
                syncPlayPauseIcons();
                syncRealPlayerCapabilities();
                showHudTemporarily();
              },
              onPlaybackQualityChange: (ev) => {
                if (ev && ev.data) {
                  state.liveQualityCode = ev.data;
                  updateQualityAndCaptionUI();
                }
              },
              onStateChange: (ev) => {
                const S = window.YT.PlayerState;
                state.isPlaying = ev.data === S.PLAYING;
                setBuffering(ev.data === S.BUFFERING || ev.data === S.UNSTARTED);
                syncPlayPauseIcons();
                if (ev.data === S.PAUSED && window.WameedResume) {
                  window.WameedResume.flushNow();
                }
                if (ev.data === S.ENDED && window.WameedResume && state.currentVideoId) {
                  window.WameedResume.markCompleted(state.currentVideoId);
                }
                if (ev.data === S.PLAYING) {
                  syncRealPlayerCapabilities();
                }
                if (ev.data === S.ENDED) {
                  if (state.isLoop) { ytPlayer.seekTo(0, true); ytPlayer.playVideo(); }
                  else if (state.autoplayNext && state.queueIds.length > 0) {
                    const nextId = state.queueIds.shift(); savePrefs(); playVideo(nextId, state.activeView === 'watch');
                  }
                }
              }
            }
          });
        }
      } else {
        setBuffering(true);
      }
    }

    function applyPlayerSettings() {
      if (!ytPlayer) return;
      try {
        if (typeof ytPlayer.setVolume === 'function') ytPlayer.setVolume(state.volume);
        if (typeof ytPlayer.setPlaybackRate === 'function') ytPlayer.setPlaybackRate(state.playbackSpeed);
        const q = QUALITY_LEVELS[state.qualityIdx];
        if (q) {
          if (typeof ytPlayer.setPlaybackQualityRange === 'function') {
            ytPlayer.setPlaybackQualityRange(q.code, q.code);
          }
          if (typeof ytPlayer.setPlaybackQuality === 'function') {
            ytPlayer.setPlaybackQuality(q.code);
          }
        }
        updateQualityAndCaptionUI();
      } catch (e) {}
    }

    function applyBrightness() {
      const dim = document.getElementById('brightnessDimLayer');
      if (dim) dim.style.opacity = Math.max(0, Math.min(0.78, (100 - state.brightness) / 100)).toFixed(2);
      const bf = document.getElementById('ccBrightFill');
      if (bf) bf.style.height = `${state.brightness}%`;
    }

    function applyVolume(val) {
      state.volume = Math.max(0, Math.min(100, Math.round(val)));
      if (ytPlayer && typeof ytPlayer.setVolume === 'function') { try { ytPlayer.unMute(); ytPlayer.setVolume(state.volume); } catch (e) {} }
      const vf = document.getElementById('ccVolumeFill');
      if (vf) vf.style.height = `${state.volume}%`;
    }

    function togglePlayPause() {
      if (!state.currentVideoId) { playVideo(state.videos[0].id, true); return; }
      if (!ytPlayer) return;
      try {
        if (state.isPlaying && typeof ytPlayer.pauseVideo === 'function') { ytPlayer.pauseVideo(); state.isPlaying = false; }
        else if (typeof ytPlayer.playVideo === 'function') { ytPlayer.playVideo(); state.isPlaying = true; }
        syncPlayPauseIcons(); showHudTemporarily();
      } catch (e) {}
    }

    function seekRelative(deltaSec) {
      if (!ytPlayer || typeof ytPlayer.getCurrentTime !== 'function') return;
      try {
        const cur = ytPlayer.getCurrentTime() || 0;
        const dur = ytPlayer.getDuration() || 9999;
        const next = Math.max(0, Math.min(dur, cur + deltaSec));
        ytPlayer.seekTo(next, true);
        const slider = document.getElementById('seekSlider');
        if (slider && dur > 0) { slider.max = dur; slider.value = next; }
        document.getElementById('timeCurrentLabel').textContent = formatTime(next);
        showGestureFeedback(deltaSec >= 0 ? 'fast-forward' : 'rewind', `${deltaSec >= 0 ? '+' : ''}${deltaSec}s (${formatTime(next)})`);
      } catch (e) {}
    }

    function cycleAbLoop() {
      let cur = 0;
      try { if (ytPlayer && typeof ytPlayer.getCurrentTime === 'function') cur = Math.floor(ytPlayer.getCurrentTime() || 0); } catch (e) {}
      if (state.abLoopA === null) {
        state.abLoopA = cur;
        showToast(`${t('toastAbA')} ${formatTime(cur)}`);
      } else if (state.abLoopB === null) {
        state.abLoopB = Math.max(state.abLoopA + 3, cur);
        showToast(`${t('toastAbB')} (${formatTime(state.abLoopA)} - ${formatTime(state.abLoopB)})`);
      } else {
        state.abLoopA = null;
        state.abLoopB = null;
        showToast(t('toastAbOff'));
      }
      renderWatchView(false);
    }

    let gestureFadeTimer = null;
    function showGestureFeedback(iconName, text, keepOpen = false) {
      const ov = document.getElementById('gestureFeedbackOverlay');
      document.getElementById('gestureIcon').setAttribute('data-lucide', iconName);
      document.getElementById('gestureText').textContent = text;
      ov.classList.remove('hidden'); refreshIcons();
      if (gestureFadeTimer) clearTimeout(gestureFadeTimer);
      if (!keepOpen) gestureFadeTimer = setTimeout(() => ov.classList.add('hidden'), 850);
    }

    function initPlayerGestures() {
      const layer = document.getElementById('gestureLayer');
      if (!layer || layer.dataset.wmV40Bound === '1') return;
      layer.dataset.wmV40Bound = '1';

      let startX = 0, startY = 0, mode = null, startTime = 0, startVal = 0, targetSeek = 0;
      let moved = false;
      let lastEdgeTapTime = 0, lastEdgeSide = null, edgeTapSeq = 0, edgeSingleTapTimer = null;
      let longPressTimer = null;
      let isLongPress2x = false, prevRateBefore2x = 1;
      let activePointerId = null, activePointerAt = 0;

      const clearLongPress = () => {
        if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
      };

      const clearEdgeTapTimer = () => {
        if (edgeSingleTapTimer) { clearTimeout(edgeSingleTapTimer); edgeSingleTapTimer = null; }
      };

      const endLongPress2x = () => {
        if (!isLongPress2x) return;
        isLongPress2x = false;
        try { if (ytPlayer && typeof ytPlayer.setPlaybackRate === 'function') ytPlayer.setPlaybackRate(prevRateBefore2x || 1); } catch (_) {}
        document.getElementById('gestureFeedbackOverlay')?.classList.add('hidden');
      };

      // IMPORTANT: resetActivePointer NEVER cancels edgeSingleTapTimer so async
      // 'lostpointercapture' on Android WebView can NEVER swallow a single tap!
      const resetActivePointer = (pid, releaseCapture = true) => {
        clearLongPress();
        endLongPress2x();
        if (releaseCapture && pid !== null && pid !== undefined) {
          try { if (layer.hasPointerCapture(pid)) layer.releasePointerCapture(pid); } catch (_) {}
        }
        startX = 0; startY = 0; mode = null; moved = false;
        activePointerId = null; activePointerAt = 0;
        document.getElementById('gestureFeedbackOverlay')?.classList.add('hidden');
      };

      layer.addEventListener('pointerdown', (e) => {
        if (state.isLocked) return;
        if (e.target && e.target.closest && e.target.closest('#playerSettingsSheet, #playerSettingsOverlay, .hud-interactive, a, button')) return;
        const now = Date.now();
        // Self-heal if a previous Android touch never sent pointerup/pointercancel
        if (activePointerId !== null && (now - activePointerAt > 1500)) {
          resetActivePointer(activePointerId, true);
        }
        if (activePointerId !== null) return;
        activePointerId = e.pointerId;
        activePointerAt = now;
        try { layer.setPointerCapture(e.pointerId); } catch (_) {}
        startX = e.clientX; startY = e.clientY; mode = null; moved = false;
        try { startTime = (ytPlayer && typeof ytPlayer.getCurrentTime === 'function') ? (ytPlayer.getCurrentTime() || 0) : 0; } catch (_) { startTime = 0; }
        clearLongPress();
        longPressTimer = setTimeout(() => {
          if (!moved && activePointerId === e.pointerId && !state.isLocked) {
            isLongPress2x = true;
            try {
              prevRateBefore2x = (ytPlayer && typeof ytPlayer.getPlaybackRate === 'function') ? (ytPlayer.getPlaybackRate() || 1) : 1;
              if (ytPlayer && typeof ytPlayer.setPlaybackRate === 'function') ytPlayer.setPlaybackRate(2);
            } catch (_) {}
            showGestureFeedback('fast-forward', '2x تسريع مؤقت', true);
          }
        }, 480);
      });

      layer.addEventListener('pointermove', (e) => {
        if (state.isLocked || activePointerId !== e.pointerId || (!startX && !startY) || (!e.buttons && e.pointerType !== 'touch')) return;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        if (!mode && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) {
          moved = true;
          clearLongPress();
          clearEdgeTapTimer();
          endLongPress2x();
          const r = layer.getBoundingClientRect();
          if (Math.abs(dx) > Math.abs(dy)) mode = 'seek';
          else { mode = (e.clientX - r.left) < r.width / 2 ? 'volume' : 'brightness'; startVal = mode === 'volume' ? state.volume : state.brightness; }
        }
        if (mode === 'seek') {
          const d = Math.round((dx / 5.5) * state.gestureSensitivity);
          const dur = (ytPlayer && typeof ytPlayer.getDuration === 'function') ? (ytPlayer.getDuration() || 600) : 600;
          targetSeek = Math.max(0, Math.min(dur, startTime + d));
          showGestureFeedback(d >= 0 ? 'fast-forward' : 'rewind', `${formatTime(targetSeek)} (${d >= 0 ? '+' : ''}${d}s)`, true);
        } else if (mode === 'volume') {
          const nv = Math.max(0, Math.min(100, startVal - (dy * 0.45 * state.gestureSensitivity)));
          applyVolume(nv); showGestureFeedback(nv === 0 ? 'volume-x' : 'volume-2', `${Math.round(nv)}%`, true);
        } else if (mode === 'brightness') {
          state.brightness = Math.round(Math.max(22, Math.min(100, startVal - (dy * 0.45 * state.gestureSensitivity))));
          applyBrightness(); showGestureFeedback('sun', `${state.brightness}%`, true);
        }
      });

      layer.addEventListener('pointerup', (e) => {
        if (activePointerId !== e.pointerId) return;
        const wasLongPress = isLongPress2x;
        const wasMoved = moved;
        const curMode = mode;
        const curSeek = targetSeek;
        // Release pointer FIRST (may synchronously/asynchronously fire lostpointercapture).
        resetActivePointer(e.pointerId, true);

        if (wasLongPress || state.isLocked) return;
        if (curMode === 'seek') {
          try { if (ytPlayer && typeof ytPlayer.seekTo === 'function') ytPlayer.seekTo(curSeek, true); } catch (_) {}
          return;
        }
        if (curMode === 'volume' || curMode === 'brightness') return;
        if (wasMoved) return;

        // Clean single/double tap handling
        const r = layer.getBoundingClientRect();
        const relX = r.width > 0 ? ((e.clientX - r.left) / r.width) : 0.5;

        // Center zone (30% - 70%): ALWAYS toggle HUD immediately (0ms delay, zero accidental seek!)
        if (relX >= 0.30 && relX <= 0.70) {
          clearEdgeTapTimer();
          lastEdgeTapTime = 0;
          lastEdgeSide = null;
          edgeTapSeq++;
          toggleHudVisibility();
          return;
        }

        // Edge zones (<30% left or >70% right): double-tap seeks, single-tap toggles HUD
        const side = relX < 0.30 ? 'left' : 'right';
        const now = Date.now();
        if (lastEdgeSide === side && (now - lastEdgeTapTime < 280)) {
          clearEdgeTapTimer();
          lastEdgeTapTime = 0;
          lastEdgeSide = null;
          edgeTapSeq++;
          const _step = Number(state.seekStepSeconds) || 10;
          seekRelative(side === 'right' ? _step : -_step);
          return;
        }

        lastEdgeTapTime = now;
        lastEdgeSide = side;
        const mySeq = ++edgeTapSeq;
        clearEdgeTapTimer();
        edgeSingleTapTimer = setTimeout(() => {
          edgeSingleTapTimer = null;
          if (mySeq === edgeTapSeq && !state.isLocked) {
            toggleHudVisibility();
          }
        }, 220);
      });

      layer.addEventListener('pointercancel', (e) => {
        if (activePointerId === e.pointerId) resetActivePointer(e.pointerId, false);
      });
      layer.addEventListener('lostpointercapture', (e) => {
        // Only clean up stale active drag state; NEVER cancel edgeSingleTapTimer!
        if (activePointerId === e.pointerId) resetActivePointer(e.pointerId, false);
      });
    }

    /* WATER-DROPLET SLIDING MAGNIFYING DOCK */
    function positionWaterLens(index, draggingX = null) {
      const dock = document.getElementById('waterDock');
      const lens = document.getElementById('waterLens');
      const tabs = Array.from(dock.querySelectorAll('.dock-tab'));
      if (!tabs.length) return;
      const dockRect = dock.getBoundingClientRect();
      const tabW = (dockRect.width - 12) / tabs.length;
      lens.style.width = `${tabW}px`;

      if (draggingX !== null) {
        const clamped = Math.max(0, Math.min(dockRect.width - 12 - tabW, draggingX - dockRect.left - 6 - tabW / 2));
        lens.style.transform = `translate3d(${clamped}px, 0, 0) scale(${state.waterScale}, ${Math.min(1.16, state.waterScale)})`;
        tabs.forEach(tb => {
          const tr = tb.getBoundingClientRect();
          const cx = tr.left + tr.width / 2;
          tb.classList.toggle('magnified', Math.abs(draggingX - cx) < tabW * 0.55);
        });
      } else {
        tabs.forEach(tb => tb.classList.remove('magnified'));
        const target = tabs[index] || tabs[0];
        const tRect = target.getBoundingClientRect();
        lens.style.transform = `translate3d(${tRect.left - dockRect.left - 6}px, 0, 0) scale(1)`;
      }
    }

    function initWaterDock() {
      const dock = document.getElementById('waterDock');
      const lens = document.getElementById('waterLens');
      const tabs = Array.from(dock.querySelectorAll('.dock-tab'));
      let dragging = false, handledByPointer = false;

      const idxAtX = (x) => tabs.findIndex(tb => { const r = tb.getBoundingClientRect(); return x >= r.left && x <= r.right; });
      const cancelDockDrag = (pid) => {
        dragging = false;
        lens.classList.remove('dragging');
        if (pid !== undefined) { try { if (dock.hasPointerCapture(pid)) dock.releasePointerCapture(pid); } catch (_) {} }
        syncDockToActiveView();
      };

      dock.addEventListener('pointerdown', (e) => {
        dragging = true; handledByPointer = false;
        try { dock.setPointerCapture(e.pointerId); } catch (_) {}
        lens.classList.add('dragging');
        positionWaterLens(0, e.clientX);
      });
      dock.addEventListener('pointermove', (e) => { if (dragging) positionWaterLens(0, e.clientX); });
      dock.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging = false; lens.classList.remove('dragging');
        try { if (dock.hasPointerCapture(e.pointerId)) dock.releasePointerCapture(e.pointerId); } catch (_) {}
        const i = idxAtX(e.clientX);
        if (i >= 0) {
          handledByPointer = true;
          const targetTab = tabs[i].getAttribute('data-dock');
          setView(targetTab);
          setTimeout(() => positionWaterLens(i), 30);
          setTimeout(() => { handledByPointer = false; }, 120);
        } else syncDockToActiveView();
      });
      dock.addEventListener('pointercancel', (e) => cancelDockDrag(e.pointerId));
      dock.addEventListener('lostpointercapture', () => { if (dragging) cancelDockDrag(); });

      tabs.forEach((tb, idx) => {
        tb.addEventListener('click', () => {
          if (handledByPointer) return;
          setView(tb.getAttribute('data-dock'));
          positionWaterLens(idx);
        });
      });
      window.addEventListener('resize', () => syncDockToActiveView());
    }

    function syncDockToActiveView() {
      const tabs = Array.from(document.getElementById('waterDock').querySelectorAll('.dock-tab'));
      const eff = state.activeView === 'watch' ? 'home' : state.activeView;
      let activeIdx = 0;
      tabs.forEach((tb, i) => {
        const act = tb.getAttribute('data-dock') === eff;
        tb.classList.toggle('active', act);
        if (act) activeIdx = i;
      });
      requestAnimationFrame(() => positionWaterLens(activeIdx));
    }

    function bindVerticalSlider(elId, minVal, maxVal, onChange) {
      const el = document.getElementById(elId);
      let active = false;
      const upd = (y) => {
        const r = el.getBoundingClientRect();
        const ratio = 1 - Math.max(0, Math.min(1, (y - r.top) / r.height));
        onChange(minVal + ratio * (maxVal - minVal));
      };
      el.addEventListener('pointerdown', (e) => { active = true; el.setPointerCapture(e.pointerId); el.classList.add('dragging'); upd(e.clientY); });
      el.addEventListener('pointermove', (e) => { if (active) upd(e.clientY); });
      el.addEventListener('pointerup', () => { active = false; el.classList.remove('dragging'); });
    }

    /* CORE NAVIGATION */
    function destroyPlayer() {
      if (progressInterval) { clearInterval(progressInterval); progressInterval = null; }
      try { if (ytPlayer && typeof ytPlayer.destroy === 'function') ytPlayer.destroy(); } catch (e) {}
      ytPlayer = null; mountedVideoId = null;
      if (playerHostEl && playerHostEl.parentNode) playerHostEl.parentNode.removeChild(playerHostEl);
      playerHostEl = null;
      state.currentVideoId = null; state.isMiniPlayer = false; state.isAudioMode = false; state.isPlaying = false;
      state.abLoopA = null; state.abLoopB = null;
      document.getElementById('miniPlayerDock').classList.add('hidden');
    }

    function playVideo(videoId, openWatch = true) {
      const v = state.videos.find(x => x.id === videoId);
      if (!v) return;
      const changed = state.currentVideoId !== videoId;
      state.currentVideoId = videoId;
      state.abLoopA = null; state.abLoopB = null;
      if (!state.pauseHistory) {
        state.historyIds = [videoId, ...state.historyIds.filter(x => x !== videoId)].slice(0, 30);
        savePrefs();
      }
      if (openWatch) { state.isMiniPlayer = false; state.activeView = 'watch'; }
      renderAll(changed);
      if (openWatch) { window.scrollTo({ top: 0, behavior: 'smooth' }); showHudTemporarily(); }
    }

    async function loadCustomYouTubeUrl(raw) {
      const id = parseYouTubeId(raw);
      if (!id) { showToast(t('toastInvalidUrl')); return false; }
      let ex = state.videos.find(v => v.id === id);
      if (!ex) {
        ex = { id, titleAr: `فيديو يوتيوب مباشر (${id})`, titleEn: `Direct YouTube Video (${id})`, channel: 'YouTube Direct', channelShort: 'YT', category: 'custom', duration: 'HD', publishedAr: 'يوتيوب • رابط مباشر', publishedEn: 'YouTube • Direct Link' };
        state.videos.unshift(ex);
        try {
          const r = await fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${id}`);
          if (r.ok) {
            const m = await r.json();
            if (m && m.title) { ex.titleAr = m.title; ex.titleEn = m.title; }
            if (m && m.author_name) { ex.channel = m.author_name; ex.channelShort = m.author_name.slice(0, 2).toUpperCase(); }
          }
        } catch (e) {}
      }
      showToast(t('toastUrlLoaded'));
      playVideo(id, true);
      return true;
    }

    function setView(viewName) {
      document.getElementById('view-channel')?.classList.add('hidden');
      document.getElementById('view-shorts')?.classList.add('hidden');
      if (viewName !== 'watch' && state.currentVideoId && state.autoPip) state.isMiniPlayer = true;
      if (viewName === 'watch') state.isMiniPlayer = false;
      state.activeView = viewName;
      renderAll(false);
      if (viewName === 'search') setTimeout(() => document.getElementById('searchInput').focus(), 80);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleTheme() {
      const veil = document.getElementById('themeMorphVeil');
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      if (veil) {
        veil.style.background = nextTheme === 'light'
          ? 'radial-gradient(circle at 18% 8%, rgba(250,248,245,0.88), rgba(237,230,218,0.45) 60%, transparent 100%)'
          : 'radial-gradient(circle at 18% 8%, rgba(12,11,16,0.92), rgba(184,150,90,0.35) 60%, transparent 100%)';
        veil.classList.remove('active');
        void veil.offsetWidth;
        veil.classList.add('active');
      }
      state.theme = nextTheme;
      savePrefs();
      renderAll(false);
    }

    function cycleSleepTimer() {
      const steps = [0, 15, 30, 60];
      state.sleepMinutes = steps[(steps.indexOf(state.sleepMinutes) + 1) % steps.length];
      if (state.sleepTimerHandle) { clearInterval(state.sleepTimerHandle); state.sleepTimerHandle = null; }
      if (state.sleepMinutes > 0) {
        state.sleepRemainingSec = state.sleepMinutes * 60;
        showToast(`${t('toastSleepSet')} ${state.sleepMinutes} ${t('minutes')}`);
        state.sleepTimerHandle = setInterval(() => {
          state.sleepRemainingSec -= 1;
          if (state.sleepRemainingSec <= 0) {
            clearInterval(state.sleepTimerHandle); state.sleepTimerHandle = null; state.sleepMinutes = 0;
            destroyPlayer(); if (state.activeView === 'watch') state.activeView = 'home'; renderAll(false);
          } else updateSleepUI();
        }, 1000);
      } else { state.sleepRemainingSec = 0; showToast(t('toastSleepOff')); }
      updateSleepUI();
    }

    function updateSleepUI() {
      const lbl = document.getElementById('sheetSleepLabel');
      const ccBtn = document.getElementById('ccSleepBtn');
      const isOn = state.sleepMinutes > 0 && state.sleepRemainingSec > 0;
      if (lbl) lbl.textContent = isOn ? formatTime(state.sleepRemainingSec) : t('sleepTimer');
      if (ccBtn) ccBtn.classList.toggle('on-plum', isOn);
    }

    function toggleIdInList(key, id) {
      const i = state[key].indexOf(id);
      if (i >= 0) { state[key].splice(i, 1); savePrefs(); return false; }
      state[key].unshift(id); savePrefs(); return true;
    }

    /* =====================================================================
       DEDICATED YOUTUBE-STYLE DETAILED SETTINGS WINDOW
       ===================================================================== */
    const SETTINGS_TABS = [
      { id: 'accounts', icon: 'users', ar: 'الحسابات والبحث', en: 'Accounts & Sync', color: '#162238' },
      { id: 'general', icon: 'sliders', ar: 'عام', en: 'General', color: '#162238' },
      { id: 'appearance', icon: 'droplets', ar: 'المظهر والشفافية', en: 'Glass & Theme', color: '#2B3B55' },
      { id: 'playback', icon: 'play-circle', ar: 'التشغيل والجودة', en: 'Playback', color: '#162238' },
      { id: 'data', icon: 'database', ar: 'البيانات والسجل', en: 'Data & History', color: '#7D6342' },
      { id: 'privacy', icon: 'shield-check', ar: 'الحماية والخصوصية', en: 'Privacy & Shield', color: '#162238' }
    ];

    function renderSettingsWindow() {
      const rail = document.getElementById('settingsCatRail');
      const pane = document.getElementById('settingsContentPane');
      const isAr = state.lang === 'ar';

      rail.innerHTML = SETTINGS_TABS.map(tb => `
        <button type="button" data-stab="${tb.id}" class="water-pill ${state.activeSettingsTab === tb.id ? 'active' : ''} shrink-0 px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2.5 text-start">
          <i data-lucide="${tb.icon}" class="w-4 h-4 shrink-0"></i>
          <span>${isAr ? tb.ar : tb.en}</span>
        </button>
      `).join('');

      rail.querySelectorAll('[data-stab]').forEach(b => b.addEventListener('click', () => {
        state.activeSettingsTab = b.getAttribute('data-stab');
        renderSettingsWindow();
        refreshIcons();
      }));

      if (state.activeSettingsTab === 'accounts') {
        const activeAcc = state.accounts.find(a => a.id === state.activeAccountId) || state.accounts[0];
        pane.innerHTML = `
          <h3 class="text-base font-bold t-primary">${isAr ? 'حسابات يوتيوب والبحث المباشر' : 'YouTube Accounts & Live Search'}</h3>
          <div class="glass-panel p-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-[#FAF8F5]" style="background:${activeAcc.color};">${escapeHtml((activeAcc.name || 'ش').charAt(0))}</div>
              <div>
                <div class="text-sm font-bold t-primary">${escapeHtml(activeAcc.name)}</div>
                <div class="text-xs t-muted" dir="ltr">${escapeHtml(activeAcc.email)}</div>
              </div>
            </div>
            <button type="button" id="swManageAccBtn" class="brand-btn px-4 py-2 text-xs font-semibold">${isAr ? 'تبديل أو إضافة حساب' : 'Switch / Add Account'}</button>
          </div>
          <div class="glass-panel p-4 space-y-2.5">
            <div class="text-xs font-bold t-primary">${isAr ? 'مفتاح YouTube Data API v3 (مجاني للبحث الشامل داخل التطبيق)' : 'YouTube Data API v3 Key (Free for Full In-App Search)'}</div>
            <div class="flex items-center gap-2">
              <input id="swYtApiKeyInput" type="password" value="${escapeHtml(state.ytApiKey || '')}" placeholder="AIzaSy..." class="flex-1 glass-panel px-3.5 py-2 text-xs t-primary focus:outline-none" dir="ltr" />
              <button type="button" id="swSaveApiKeyBtn" class="brand-btn px-4 py-2 text-xs font-semibold">${isAr ? 'حفظ' : 'Save'}</button>
            </div>
            <button type="button" id="swOpenKeyGuideBtn" class="water-pill px-3 py-1.5 text-[11px] font-bold text-[#C9A96E] inline-flex items-center gap-1.5"><i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>${isAr ? 'كيف أستخرج المفتاح؟ (شرح خطوة بخطوة)' : 'How to get API Key?'}</span></button>
            <p class="text-[11px] t-muted">${isAr ? 'كل حساب يحتفظ بسجل مشاهداته واشتراكاته وملاحظاته بشكل مستقل. الربط الفوري التلقائي بحساب جوجل يتفعّل مباشرة في نسخة الأندرويد.' : 'Each account stores its own history, subscriptions & notes. Direct Google OAuth auto-sync activates in the Android build.'}</p>
          </div>`;
        document.getElementById('swManageAccBtn').addEventListener('click', () => {
          document.getElementById('settingsWindowOverlay').classList.add('hidden');
          openAccountModal();
        });
        document.getElementById('swSaveApiKeyBtn').addEventListener('click', () => {
          state.ytApiKey = document.getElementById('swYtApiKeyInput').value.trim();
          savePrefs();
          showToast(isAr ? 'تم حفظ مفتاح البحث المباشر' : 'Search API key saved');
        });
      }
      else if (state.activeSettingsTab === 'general') {
        pane.innerHTML = `
          <h3 class="text-base font-bold t-primary">${isAr ? 'الإعدادات العامة' : 'General Settings'}</h3>
          <div class="glass-panel overflow-hidden">
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'لغة التطبيق' : 'App Language'}</div><div class="text-xs t-muted">${isAr ? 'العربية (IBM Plex Sans Arabic) / الإنجليزية (Plus Jakarta Sans)' : 'Arabic / English bilingual typography'}</div></div>
              <button type="button" id="swLangBtn" class="water-pill px-4 py-1.5 text-xs font-bold">${isAr ? 'English' : 'العربية'}</button>
            </div>
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'تذكير أخذ استراحة' : 'Remind Me to Take a Break'}</div><div class="text-xs t-muted">${isAr ? 'تنبيه هادئ عند تجاوز مدة المشاهدة المحددة' : 'Gentle reminder after continuous watching'}</div></div>
              <button type="button" id="swBreakBtn" class="water-pill px-3.5 py-1.5 text-xs font-semibold">${state.breakReminderMin ? `${state.breakReminderMin} ${t('minutes')}` : (isAr ? 'إيقاف' : 'Off')}</button>
            </div>
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'وضع التركيز الهادئ' : 'Calm Focus Mode'}</div><div class="text-xs t-muted">${isAr ? 'إخفاء البطاقة الترحيبية وتقليل العناصر المشتتة' : 'Hides spotlight banners for pure feed focus'}</div></div>
              <button type="button" id="swFocusToggle" class="water-switch ${state.isFocusMode ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
          </div>`;
        document.getElementById('swLangBtn').addEventListener('click', () => { state.lang = isAr ? 'en' : 'ar'; savePrefs(); renderAll(false); renderSettingsWindow(); refreshIcons(); });
        document.getElementById('swBreakBtn').addEventListener('click', () => { const s = [0, 30, 45, 60]; state.breakReminderMin = s[(s.indexOf(state.breakReminderMin) + 1) % s.length]; savePrefs(); renderSettingsWindow(); });
        bindDraggableSwitch(document.getElementById('swFocusToggle'), state.isFocusMode, (val) => { state.isFocusMode = val; savePrefs(); renderAll(false); });
      }
      else if (state.activeSettingsTab === 'appearance') {
        pane.innerHTML = `
          <h3 class="text-base font-bold t-primary">${isAr ? 'المظهر والشفافية الزجاجية' : 'Appearance & Live Glass'}</h3>
          <div class="glass-panel overflow-hidden">
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'الوضع النهاري / الليلي' : 'Day / Night Theme'}</div><div class="text-xs t-muted">${state.theme === 'dark' ? (isAr ? 'الوضع الليلي العميق نشط' : 'Night Mode active') : (isAr ? 'الوضع النهاري الأبيض السكري نشط' : 'Day Mode active')}</div></div>
              <button type="button" id="swThemeToggle" class="water-switch ${state.theme === 'light' ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
            <div class="setting-row px-4 py-4 space-y-2">
              <div class="flex justify-between text-xs"><span class="font-semibold t-primary">${isAr ? 'درجة الشفافية (Glass Opacity)' : 'Glass Opacity'}</span><span id="swAlphaVal" class="font-mono font-bold t-secondary">${Math.round(state.glassAlpha * 100)}%</span></div>
              <input id="swAlphaSlider" type="range" min="0.22" max="0.90" step="0.02" value="${state.glassAlpha}" class="glass-range" />
            </div>
            <div class="setting-row px-4 py-4 space-y-2">
              <div class="flex justify-between text-xs"><span class="font-semibold t-primary">${isAr ? 'قوة التمويه الضبابي (Blur)' : 'Frosted Blur Depth'}</span><span id="swBlurVal" class="font-mono font-bold t-secondary">${Math.round(state.glassBlur)}px</span></div>
              <input id="swBlurSlider" type="range" min="8" max="48" step="2" value="${state.glassBlur}" class="glass-range" />
            </div>
            <div class="setting-row px-4 py-4 space-y-2">
              <div class="flex justify-between text-xs"><span class="font-semibold t-primary">${isAr ? 'نعومة استدارة الزوايا' : 'Corner Softness'}</span><span id="swRadVal" class="font-mono font-bold t-secondary">${Math.round(state.cardRadius)}px</span></div>
              <input id="swRadSlider" type="range" min="16" max="36" step="2" value="${state.cardRadius}" class="glass-range" />
            </div>
            <div class="setting-row px-4 py-4 space-y-2">
              <div class="flex justify-between text-xs"><span class="font-semibold t-primary">${isAr ? 'قوة تكبير قطرة الماء' : 'Water-Droplet Magnification'}</span><span id="swWaterVal" class="font-mono font-bold t-secondary">${state.waterScale.toFixed(2)}x</span></div>
              <input id="swWaterSlider" type="range" min="1.05" max="1.26" step="0.03" value="${state.waterScale}" class="glass-range" />
            </div>
          </div>`;
        bindDraggableSwitch(document.getElementById('swThemeToggle'), state.theme === 'light', (val) => { state.theme = val ? 'light' : 'dark'; savePrefs(); renderAll(false); });
        document.getElementById('swAlphaSlider').addEventListener('input', (e) => { state.glassAlpha = Number(e.target.value); document.getElementById('swAlphaVal').textContent = `${Math.round(state.glassAlpha * 100)}%`; applyGlassVars(); savePrefs(); });
        document.getElementById('swBlurSlider').addEventListener('input', (e) => { state.glassBlur = Number(e.target.value); document.getElementById('swBlurVal').textContent = `${Math.round(state.glassBlur)}px`; applyGlassVars(); savePrefs(); });
        document.getElementById('swRadSlider').addEventListener('input', (e) => { state.cardRadius = Number(e.target.value); document.getElementById('swRadVal').textContent = `${Math.round(state.cardRadius)}px`; applyGlassVars(); savePrefs(); });
        document.getElementById('swWaterSlider').addEventListener('input', (e) => { state.waterScale = Number(e.target.value); document.getElementById('swWaterVal').textContent = `${state.waterScale.toFixed(2)}x`; applyGlassVars(); savePrefs(); });
      }
      else if (state.activeSettingsTab === 'playback') {
        const bgLabels = { always: isAr ? 'دائماً' : 'Always', headphones: isAr ? 'مع السماعات' : 'Headphones', off: isAr ? 'إيقاف' : 'Off' };
        pane.innerHTML = `
          <h3 class="text-base font-bold t-primary">${isAr ? 'إعدادات التشغيل والمشغّل' : 'Playback & Player'}</h3>
          <div class="glass-panel overflow-hidden">
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'التشغيل التلقائي للفيديو التالي' : 'Autoplay Up Next'}</div><div class="text-xs t-muted">${isAr ? 'ينتقل تلقائياً للمقطع التالي في قائمتك' : 'Plays the next queued video automatically'}</div></div>
              <button type="button" id="swAutoplay" class="water-switch ${state.autoplayNext ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'التشغيل بالخلفية' : 'Background Playback'}</div><div class="text-xs t-muted">${isAr ? 'استمرار الصوت عند الخروج من التطبيق' : 'Keep audio playing outside the app'}</div></div>
              <button type="button" id="swBgPlay" class="water-pill px-3.5 py-1.5 text-xs font-semibold">${bgLabels[state.bgPlayPolicy]}</button>
            </div>
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'النافذة العائمة التلقائية' : 'Auto Floating Mini-Player'}</div><div class="text-xs t-muted">${isAr ? 'تصغير المشغّل تلقائياً عند العودة لتصفح الرئيسية' : 'Minimize player smoothly when browsing'}</div></div>
              <button type="button" id="swAutoPip" class="water-switch ${state.autoPip ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
            <div class="setting-row px-4 py-4 space-y-2">
              <div class="flex justify-between text-xs"><span class="font-semibold t-primary">${isAr ? 'حساسية السحب في المشغّل (تقديم / صوت / سطوع)' : 'Player Swipe Sensitivity'}</span><span id="swSensVal" class="font-mono font-bold t-secondary">${state.gestureSensitivity.toFixed(1)}x</span></div>
              <input id="swSensSlider" type="range" min="1" max="3" step="0.5" value="${state.gestureSensitivity}" class="glass-range" />
            </div>
          </div>`;
        bindDraggableSwitch(document.getElementById('swAutoplay'), state.autoplayNext, (val) => { state.autoplayNext = val; savePrefs(); });
        document.getElementById('swBgPlay').addEventListener('click', () => { const o = ['always', 'headphones', 'off']; state.bgPlayPolicy = o[(o.indexOf(state.bgPlayPolicy) + 1) % o.length]; savePrefs(); renderSettingsWindow(); });
        bindDraggableSwitch(document.getElementById('swAutoPip'), state.autoPip, (val) => { state.autoPip = val; savePrefs(); });
        document.getElementById('swSensSlider').addEventListener('input', (e) => { state.gestureSensitivity = Number(e.target.value); document.getElementById('swSensVal').textContent = `${state.gestureSensitivity.toFixed(1)}x`; savePrefs(); });
      }
      else if (state.activeSettingsTab === 'data') {
        pane.innerHTML = `
          <h3 class="text-base font-bold t-primary">${isAr ? 'البيانات وسجل المشاهدة' : 'Data & History'}</h3>
          <div class="glass-panel overflow-hidden">
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'توفير البيانات' : 'Data Saver Mode'}</div><div class="text-xs t-muted">${isAr ? 'تقليل جودة الفيديو تلقائياً على بيانات الجوال' : 'Reduces stream quality on mobile data'}</div></div>
              <button type="button" id="swDataSaver" class="water-switch ${state.dataSaver ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'إيقاف سجل المشاهدة مؤقتاً' : 'Pause Watch History'}</div><div class="text-xs t-muted">${isAr ? 'لن يتم حفظ المقاطع التي تشاهدها في السجل' : 'Stops recording newly played videos'}</div></div>
              <button type="button" id="swPauseHist" class="water-switch ${state.pauseHistory ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'مسح سجل المشاهدة' : 'Clear Watch History'}</div><div class="text-xs t-muted">${state.historyIds.length} ${t('videosCount')}</div></div>
              <button type="button" id="swClearHist" class="water-pill px-4 py-1.5 text-xs font-semibold text-[#B8965A]">${isAr ? 'مسح الآن' : 'Clear'}</button>
            </div>
          </div>`;
        bindDraggableSwitch(document.getElementById('swDataSaver'), state.dataSaver, (val) => { state.dataSaver = val; savePrefs(); });
        bindDraggableSwitch(document.getElementById('swPauseHist'), state.pauseHistory, (val) => { state.pauseHistory = val; savePrefs(); });
        document.getElementById('swClearHist').addEventListener('click', () => { state.historyIds = []; savePrefs(); showToast(t('toastHistoryCleared')); renderSettingsWindow(); if (state.activeView === 'library') renderLibrary(); });
      }
      else if (state.activeSettingsTab === 'privacy') {
        pane.innerHTML = `
          <h3 class="text-base font-bold t-primary">${isAr ? 'الحماية والخصوصية' : 'Privacy & Protection'}</h3>
          <div class="glass-panel overflow-hidden">
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'درع حجب الإعلانات والتتبع' : 'Ad & Tracker Shield'}</div><div class="text-xs t-muted">${isAr ? 'تفعيل الحماية القصوى وتقليل التتبع أثناء التشغيل' : 'Enables privacy playback and native APK ad blocking'}</div></div>
              <button type="button" id="swAdShield" class="water-switch ${state.adShield ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'تخطي الفقرات الترويجية والمقدمات' : 'Skip Sponsored Segments'}</div><div class="text-xs t-muted">${isAr ? 'تخطي تلقائي للفقرات الإعلانية داخل الفيديو' : 'Auto-skips sponsor reads inside videos'}</div></div>
              <button type="button" id="swSkipIntros" class="water-switch ${state.skipIntros ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
            <div class="setting-row px-4 py-3.5 flex items-center justify-between gap-3">
              <div><div class="text-sm font-semibold t-primary">${isAr ? 'إخفاء المقاطع القصيرة المشتتة' : 'Hide Short Clips Shelf'}</div><div class="text-xs t-muted">${isAr ? 'تركيز كامل على الفيديوهات الطويلة والوثائقيات' : 'Keeps your home feed focused on full videos'}</div></div>
              <button type="button" id="swHideShorts" class="water-switch ${state.hideShorts ? 'on' : ''}"><span class="water-switch-thumb"></span></button>
            </div>
          </div>`;
        bindDraggableSwitch(document.getElementById('swAdShield'), state.adShield, (val) => { state.adShield = val; savePrefs(); renderMiniAndControlCenter(false); });
        bindDraggableSwitch(document.getElementById('swSkipIntros'), state.skipIntros, (val) => { state.skipIntros = val; savePrefs(); });
        bindDraggableSwitch(document.getElementById('swHideShorts'), state.hideShorts, (val) => { state.hideShorts = val; savePrefs(); });
      }
      else if (state.activeSettingsTab === 'brand') {
        pane.innerHTML = `
          <h3 class="text-base font-bold t-primary">${isAr ? 'هوية وَمِيض اللونية (3 أساسية + 5 ثانوية — غير الأسود والأبيض)' : 'WAMEED 6-Color Identity (2 Primary + 4 Secondary)'}</h3>
          <p class="text-xs t-muted">${isAr ? 'الكحلي الملكي والذهبي المطفأ والأردوازي الليلي هي الألوان الثلاثة الأساسية مع 5 ألوان ثانوية هادئة، بينما الأسود والأبيض مخصصان لخلفية الوضع الليلي والنهاري.' : 'Royal Oud & Twilight Plum anchor the brand across both themes; Obsidian & White serve Night and Day.'}</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            ${BRAND_COLORS.map(c => {
              const isLight = c.hex === '#EDE6DA';
              return `
                <button type="button" data-copy-hex="${c.hex}" class="text-start water-card p-2 flex flex-col">
                  <div class="h-16 w-full rounded-[18px] p-2.5 flex items-start justify-between border border-black/10" style="background:${c.hex};">
                    <span class="text-[9px] font-bold px-2 py-0.5 rounded-full ${isLight ? 'bg-black/10 text-[#1B1615]' : 'bg-black/40 text-[#FAF8F5]'}">${c.role === 'primary' ? t('primaryRole') : t('secondaryRole')}</span>
                    <span class="font-mono text-[10px] font-bold ${isLight ? 'text-[#1B1615]' : 'text-[#FAF8F5]'}">${c.hex}</span>
                  </div>
                  <div class="px-1.5 pt-2 pb-1 text-xs font-bold t-primary truncate">${escapeHtml(isAr ? c.nameAr : c.nameEn)}</div>
                </button>`;
            }).join('')}
          </div>`;
        pane.querySelectorAll('[data-copy-hex]').forEach(b => b.addEventListener('click', () => copyText(b.getAttribute('data-copy-hex'))));
      }
    }

    /* MAIN VIEW RENDERERS */
    function renderThemeAndLang() {
      const html = document.documentElement;
      html.setAttribute('data-theme', state.theme);
      html.lang = state.lang;
      html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
      applyGlassVars();

      document.getElementById('brandTitle').textContent = t('brandTitle');
      document.getElementById('brandTagline').textContent = t('brandTagline');
      document.getElementById('searchInput').placeholder = t('searchPlaceholder');
      document.getElementById('noteInput').placeholder = t('notePlaceholder');
      document.getElementById('themeIcon').setAttribute('data-lucide', state.theme === 'dark' ? 'sun' : 'moon');
      document.getElementById('ccThemeIcon').setAttribute('data-lucide', state.theme === 'dark' ? 'moon' : 'sun');

      document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.getAttribute('data-i18n'); if (k) el.textContent = t(k); });
      document.querySelectorAll('.rtl-flip').forEach(ic => { ic.style.transform = state.lang === 'en' ? 'rotate(180deg)' : 'none'; });
    }

    function renderViewsVisibility() {
      ['home', 'watch', 'subscriptions', 'library', 'search', 'shorts'].forEach(v => document.getElementById(`view-${v}`).classList.toggle('hidden', state.activeView !== v));
      document.getElementById('spotlightCard').classList.toggle('hidden', state.isFocusMode);
      syncDockToActiveView();
    }

    function buildVideoCardHtml(v) {
      const title = getVideoTitle(v);
      const isSaved = state.savedIds.includes(v.id);
      const isCur = state.currentVideoId === v.id;
      const accent = CAT_ACCENTS[v.category] || '#162238';
      return `
        <article class="water-card p-2.5 flex flex-col group cursor-pointer" data-play-id="${v.id}">
          <div class="relative aspect-video rounded-[20px] overflow-hidden" style="background: radial-gradient(circle at 75% 25%, ${accent}, rgba(24,35,56,0.92) 60%, #0C0B10 100%);">
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25">
              <svg width="46" height="46" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M5.5 21.5C8.5 17.5 12.2 15.8 16 15.8C19.8 15.8 23.5 17.5 26.5 21.5" stroke="#EDE6DA" stroke-width="1.4" stroke-linecap="round"/>
                <path d="M13.2 10.6C13.2 9.7 14.2 9.1 15 9.6L21.8 13.7C22.6 14.2 22.6 15.3 21.8 15.8L15 19.9C14.2 20.4 13.2 19.8 13.2 18.9V10.6Z" fill="#FAF8F5"/>
              </svg>
            </div>
            <img src="${getThumbUrl(v.id)}" alt="${escapeHtml(title)}" loading="lazy" class="relative z-10 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.style.display='none'" />
            <div class="absolute inset-0 z-20 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none"></div>
            <span class="absolute z-20 bottom-2.5 end-2.5 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-[#EDE6DA]/22 text-[10px] font-semibold text-[#FAF8F5]">${escapeHtml(v.duration)}</span>
            <span class="absolute z-20 top-2.5 end-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-[#FAF8F5] backdrop-blur-md" style="background:${accent}cc;">${escapeHtml(getCategoryLabel(v.category))}</span>
            ${isCur ? `<span class="absolute z-20 top-2.5 start-2.5 px-2.5 py-0.5 rounded-full bg-[#162238] text-[10px] font-semibold text-[#FAF8F5]">${state.lang === 'ar' ? 'يعمل الآن' : 'Playing'}</span>` : ''}
            <div class="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span class="w-12 h-12 rounded-full backdrop-blur-md border border-[#EDE6DA]/42 flex items-center justify-center shadow-2xl" style="background: linear-gradient(135deg, rgba(184,150,90,0.9), rgba(43,59,85,0.85));">
                <i data-lucide="play" class="w-5 h-5 text-[#FAF8F5] fill-[#FAF8F5]"></i>
              </span>
            </div>
          </div>
          <div class="pt-3 px-1.5 pb-1 flex gap-3 items-start flex-1">
            <button type="button" data-open-ch-id="${escapeHtml(v.channelId || '')}" data-open-ch-name="${escapeHtml(v.channel || '')}" class="w-9 h-9 rounded-full shrink-0 overflow-hidden flex items-center justify-center border border-[#B8965A]/40 bg-[#162238] hover:scale-105 transition-transform" title="افتح القناة">${v.channelLogo ? `<img src="${escapeHtml(v.channelLogo)}" alt="" class="w-full h-full object-cover" loading="lazy" />` : `<i data-lucide="tv" class="w-4 h-4 text-[#C9A96E]"></i>`}</button>
            <div class="min-w-0 flex-1 space-y-1">
              <h3 class="text-sm font-semibold t-primary line-clamp-2 leading-snug">${escapeHtml(title)}</h3>
              <p class="text-xs t-muted truncate">${escapeHtml(v.channel)}</p>
              <p class="text-[11px] t-muted opacity-80">${escapeHtml(getVideoPublished(v))}</p>
              <div class="flex items-center gap-1 pt-1.5">
                <button type="button" data-card-comments="${escapeHtml(v.id)}" class="water-pill px-2.5 py-1 text-[10px] inline-flex items-center gap-1" title="التعليقات"><i data-lucide="message-square" class="w-3 h-3"></i><span>تعليقات</span></button>
                <button type="button" data-card-copy="${escapeHtml(v.id)}" class="water-pill px-2.5 py-1 text-[10px] inline-flex items-center gap-1" title="نسخ الرابط"><i data-lucide="link-2" class="w-3 h-3"></i><span>نسخ</span></button>
                <button type="button" data-card-menu="${escapeHtml(v.id)}" class="water-pill w-7 h-7 flex items-center justify-center ms-auto" title="خيارات الفيديو"><i data-lucide="more-vertical" class="w-3.5 h-3.5"></i></button>
              </div>
            </div>
            <div class="flex flex-col gap-1.5 shrink-0">
              <button type="button" data-card-save="${v.id}" class="w-8 h-8 rounded-full flex items-center justify-center ${isSaved ? 'bg-[#162238] text-[#FAF8F5]' : 'water-pill'}"><i data-lucide="bookmark" class="w-3.5 h-3.5"></i></button>
              <button type="button" data-card-queue="${v.id}" class="w-8 h-8 rounded-full water-pill flex items-center justify-center"><i data-lucide="list-plus" class="w-3.5 h-3.5"></i></button>
            </div>
          </div>
        </article>`;
    }

    function attachCardListeners(container) {
      container.querySelectorAll('[data-play-id]').forEach(c => c.addEventListener('click', (e) => { if (e.target.closest('[data-card-save]') || e.target.closest('[data-card-queue]')) return; playVideo(c.getAttribute('data-play-id'), true); }));
      container.querySelectorAll('[data-card-save]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); const a = toggleIdInList('savedIds', b.getAttribute('data-card-save')); showToast(a ? t('toastSaved') : t('toastUnsaved')); renderAll(false); }));
      container.querySelectorAll('[data-card-queue]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); const id = b.getAttribute('data-card-queue'); if (!state.queueIds.includes(id)) { state.queueIds.push(id); savePrefs(); } showToast(t('toastAddedQueue')); }));
    }

    function renderHomeFeed() {
      const cats = ['all', 'documentaries', 'culture', 'science', 'calm'];
      if (state.videos.some(v => v.category === 'custom')) cats.push('custom');
      const chips = document.getElementById('categoryChips');
      chips.innerHTML = cats.map(c => `<button type="button" data-cat="${c}" class="water-pill ${state.selectedCategory === c ? 'active' : ''} shrink-0 px-4 py-2 text-xs font-semibold">${escapeHtml(getCategoryLabel(c))}</button>`).join('');
      chips.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { state.selectedCategory = b.getAttribute('data-cat'); renderHomeFeed(); refreshIcons(); }));
      const list = state.videos.filter(v => state.selectedCategory === 'all' || v.category === state.selectedCategory);
      const grid = document.getElementById('videoGrid');
      grid.innerHTML = list.map(buildVideoCardHtml).join('');
      attachCardListeners(grid);
    }

    function renderWatchView(forceReload = false) {
      const v = state.videos.find(x => x.id === state.currentVideoId);
      if (!v) return;
      document.getElementById('watchPrimaryCol').className = state.isTheater ? 'lg:col-span-12 space-y-4' : 'lg:col-span-8 space-y-4';
      document.getElementById('watchSideCol').className = state.isTheater ? 'lg:col-span-12 space-y-3' : 'lg:col-span-4 space-y-3';
      document.getElementById('watchTheaterBtn').classList.toggle('active-toggle', state.isTheater);
      document.getElementById('watchAmbientBtn').classList.toggle('active-toggle', state.isAmbient);
      document.getElementById('playerAmbientWrap').classList.toggle('aura-on', state.isAmbient);

      document.getElementById('hudTitle').textContent = getVideoTitle(v);
      document.getElementById('hudSpeedPill').textContent = `${state.playbackSpeed}x`;
      const qObj = QUALITY_LEVELS[state.qualityIdx];
      updateQualityAndCaptionUI();
      document.getElementById('hudZoomLabel').textContent = state.isZoomFill ? 'Fill' : '16:9';
      document.getElementById('mainPlayerMount').style.transform = state.isZoomFill ? 'scale(1.16)' : 'scale(1)';

      const abBadge = document.getElementById('abLoopBadge');
      if (state.abLoopA !== null) {
        abBadge.classList.remove('hidden');
        abBadge.textContent = state.abLoopB !== null ? `A-B ${formatTime(state.abLoopA)}→${formatTime(state.abLoopB)}` : `A ${formatTime(state.abLoopA)}`;
      } else abBadge.classList.add('hidden');

      document.getElementById('audioModeOverlay').classList.toggle('hidden', !state.isAudioMode);
      document.getElementById('audioOverlayTitle').textContent = getVideoTitle(v);
      document.getElementById('audioOverlayChannel').textContent = v.channel;
      document.getElementById('lockOverlay').classList.toggle('hidden', !state.isLocked);
      if (state.isLocked) document.getElementById('playerHud').classList.add('hud-hidden');

      if (state.activeView === 'watch' && !state.isMiniPlayer) mountPlayerInto('mainPlayerMount', forceReload);

      document.getElementById('watchTitle').textContent = getVideoTitle(v);
      document.getElementById('watchCategoryPill').textContent = getCategoryLabel(v.category);
      document.getElementById('watchMetaText').textContent = `${v.duration} • ${getVideoPublished(v)}`;
      document.getElementById('watchChannelAvatar').textContent = v.channelShort;
      document.getElementById('watchChannelName').textContent = v.channel;
      document.getElementById('watchChannelSub').textContent = t('channelVerified');

      const isSub = state.subscribedChannels.includes(v.channel);
      const subBtn = document.getElementById('subscribeBtn');
      subBtn.textContent = isSub ? t('subscribed') : t('subscribe');
      subBtn.className = isSub ? 'ms-2 px-4 py-2 text-xs font-semibold water-pill active-toggle' : 'ms-2 px-4 py-2 text-xs font-semibold brand-btn';

      const isLiked = state.likedIds.includes(v.id);
      const baseLikes = 12400 + ((v.id.charCodeAt(0) + v.id.charCodeAt(1)) * 17);
      const dispLikes = isLiked ? baseLikes + 1 : baseLikes;
      document.getElementById('likeCountBadge').textContent = dispLikes >= 1000 ? `${(dispLikes / 1000).toFixed(1)}K` : String(dispLikes);
      document.getElementById('likeBtn').classList.toggle('active-toggle', isLiked);
      document.getElementById('dislikeBtn').classList.toggle('active-toggle', state.dislikedIds.includes(v.id));
      renderCommentsSection(v);
      document.getElementById('likeBtn').querySelector('span').textContent = isLiked ? t('likedBtn') : t('likeBtn');
      const isSaved = state.savedIds.includes(v.id);
      document.getElementById('saveBtn').classList.toggle('active-toggle', isSaved);
      document.getElementById('saveBtn').querySelector('span').textContent = isSaved ? t('savedBtn') : t('saveBtn');

      // Player Settings Sheet (V27: in-place active update so .wm-v24-lens NEVER vanishes on tap!)
      const qBar = document.getElementById('sheetQualityPills');
      if (qBar) {
        const qLangKey = `${state.lang}|${QUALITY_LEVELS.length}`;
        if (qBar.dataset.wmLangKey !== qLangKey || qBar.querySelectorAll(':scope > button[data-set-q]').length !== QUALITY_LEVELS.length) {
          qBar.dataset.wmLangKey = qLangKey;
          qBar.innerHTML = QUALITY_LEVELS.map((q, idx) =>
            `<button type="button" data-set-q="${idx}" class="water-pill ${state.qualityIdx === idx ? 'active' : ''} px-3 py-1.5 text-xs font-semibold">${state.lang === 'ar' ? q.labelAr : q.labelEn}</button>`
          ).join('');
          qBar.querySelectorAll('[data-set-q]').forEach(b => b.addEventListener('click', () => {
            state.qualityIdx = Number(b.getAttribute('data-set-q'));
            qBar.querySelectorAll('[data-set-q]').forEach(btn => btn.classList.toggle('active', Number(btn.getAttribute('data-set-q')) === state.qualityIdx));
            if (typeof applyPlayerSettings === 'function') applyPlayerSettings();
            if (typeof qBar.__wmV24Sync === 'function') qBar.__wmV24Sync();
          }));
        } else {
          qBar.querySelectorAll('[data-set-q]').forEach(btn => btn.classList.toggle('active', Number(btn.getAttribute('data-set-q')) === state.qualityIdx));
          if (typeof qBar.__wmV24Sync === 'function') qBar.__wmV24Sync();
        }
      }

      const spBar = document.getElementById('sheetSpeedPills');
      if (spBar) {
        if (spBar.querySelectorAll(':scope > button[data-set-sp]').length !== SPEED_LEVELS.length) {
          spBar.innerHTML = SPEED_LEVELS.map(sp =>
            `<button type="button" data-set-sp="${sp}" class="water-pill ${state.playbackSpeed === sp ? 'active' : ''} px-3 py-1.5 text-xs font-mono font-semibold">${sp}x</button>`
          ).join('');
          spBar.querySelectorAll('[data-set-sp]').forEach(b => b.addEventListener('click', () => {
            state.playbackSpeed = Number(b.getAttribute('data-set-sp'));
            spBar.querySelectorAll('[data-set-sp]').forEach(btn => btn.classList.toggle('active', Number(btn.getAttribute('data-set-sp')) === state.playbackSpeed));
            if (typeof applyPlayerSettings === 'function') applyPlayerSettings();
            if (typeof spBar.__wmV24Sync === 'function') spBar.__wmV24Sync();
          }));
        } else {
          spBar.querySelectorAll('[data-set-sp]').forEach(btn => btn.classList.toggle('active', Number(btn.getAttribute('data-set-sp')) === state.playbackSpeed));
          if (typeof spBar.__wmV24Sync === 'function') spBar.__wmV24Sync();
        }
      }

      const eqBar = document.getElementById('sheetAudioEqPills');
      if (eqBar) {
        const eqLangKey = `${state.lang}|${AUDIO_PROFILES.length}`;
        if (eqBar.dataset.wmLangKey !== eqLangKey || eqBar.querySelectorAll(':scope > button[data-set-eq]').length !== AUDIO_PROFILES.length) {
          eqBar.dataset.wmLangKey = eqLangKey;
          eqBar.innerHTML = AUDIO_PROFILES.map(ap =>
            `<button type="button" data-set-eq="${ap.id}" class="water-pill ${state.audioProfile === ap.id ? 'active' : ''} px-3 py-1.5 text-xs font-semibold">${state.lang === 'ar' ? ap.ar : ap.en}</button>`
          ).join('');
          eqBar.querySelectorAll('[data-set-eq]').forEach(b => b.addEventListener('click', () => {
            state.audioProfile = b.getAttribute('data-set-eq');
            eqBar.querySelectorAll('[data-set-eq]').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-set-eq') === state.audioProfile));
            if (notify && typeof savePrefs === 'function') savePrefs();
            if (typeof eqBar.__wmV24Sync === 'function') eqBar.__wmV24Sync();
          }));
        } else {
          eqBar.querySelectorAll('[data-set-eq]').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-set-eq') === state.audioProfile));
          if (typeof eqBar.__wmV24Sync === 'function') eqBar.__wmV24Sync();
        }
      }
      document.getElementById('sheetLoopBtn').classList.toggle('active-toggle', state.isLoop);

      // Notes
      const notes = state.notesByVideo[v.id] || [];
      const nList = document.getElementById('videoNotesList');
      if (!notes.length) nList.innerHTML = `<p class="text-xs t-muted">${escapeHtml(t('noNotesYet'))}</p>`;
      else {
        nList.innerHTML = notes.map((n, i) => `
          <div class="flex items-center justify-between gap-2 px-3.5 py-2 rounded-full water-pill">
            <div class="flex items-center gap-2.5 min-w-0">
              <button type="button" data-jump-sec="${n.sec}" class="px-2.5 py-1 rounded-full bg-[#162238] text-[11px] font-mono font-bold text-[#FAF8F5] shrink-0">${formatTime(n.sec)}</button>
              <span class="text-xs t-primary truncate">${escapeHtml(n.text)}</span>
            </div>
            <button type="button" data-del-note="${i}" class="w-7 h-7 rounded-full hover:bg-black/15 flex items-center justify-center shrink-0"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
          </div>`).join('');
        nList.querySelectorAll('[data-jump-sec]').forEach(b => b.addEventListener('click', () => { if (ytPlayer && typeof ytPlayer.seekTo === 'function') { ytPlayer.seekTo(Number(b.getAttribute('data-jump-sec')), true); ytPlayer.playVideo(); } }));
        nList.querySelectorAll('[data-del-note]').forEach(b => b.addEventListener('click', () => { state.notesByVideo[v.id].splice(Number(b.getAttribute('data-del-note')), 1); savePrefs(); renderWatchView(false); refreshIcons(); }));
      }

      const rel = state.videos.filter(x => x.id !== v.id);
      document.getElementById('upNextCount').textContent = `${rel.length} ${t('videosCount')}`;
      const rEl = document.getElementById('relatedList');
      rEl.innerHTML = rel.map(it => `
        <div data-related-id="${it.id}" class="water-card p-2.5 flex gap-3 cursor-pointer items-center">
          <div class="relative w-32 aspect-video rounded-[16px] overflow-hidden bg-[#162238] shrink-0">
            <img src="${getThumbUrl(it.id)}" alt="${escapeHtml(getVideoTitle(it))}" loading="lazy" class="w-full h-full object-cover" onerror="this.style.display='none'" />
            <span class="absolute bottom-1.5 end-1.5 px-2 py-0.5 rounded-full bg-black/75 text-[9px] font-semibold text-[#FAF8F5]">${escapeHtml(it.duration)}</span>
          </div>
          <div class="min-w-0 flex-1 space-y-1">
            <h4 class="text-xs font-semibold t-primary line-clamp-2 leading-snug">${escapeHtml(getVideoTitle(it))}</h4>
            <p class="text-[11px] t-muted truncate">${escapeHtml(it.channel)}</p>
          </div>
        </div>`).join('');
      rEl.querySelectorAll('[data-related-id]').forEach(el => el.addEventListener('click', () => playVideo(el.getAttribute('data-related-id'), true)));
    }

    function renderSubscriptions() {
      const bar = document.getElementById('subscribedChannelsBar');
      const grid = document.getElementById('subsVideoGrid');
      const chips = ['all', ...state.subscribedChannels];
      bar.innerHTML = chips.map(ch => `<button type="button" data-sub-ch="${escapeHtml(ch)}" class="water-pill ${state.selectedSubChannel === ch ? 'active' : ''} shrink-0 px-4 py-2 text-xs font-semibold">${ch === 'all' ? escapeHtml(t('allSubscribed')) : escapeHtml(ch)}</button>`).join('');
      bar.querySelectorAll('[data-sub-ch]').forEach(b => b.addEventListener('click', () => { state.selectedSubChannel = b.getAttribute('data-sub-ch'); renderSubscriptions(); refreshIcons(); }));
      const vids = state.videos.filter(v => state.subscribedChannels.includes(v.channel) && (state.selectedSubChannel === 'all' || v.channel === state.selectedSubChannel));
      grid.innerHTML = vids.length ? vids.map(buildVideoCardHtml).join('') : `<div class="col-span-full glass-panel p-8 text-center text-sm t-muted">${t('emptyList')}</div>`;
      attachCardListeners(grid);
    }

    function renderLibrary() {
      ['saved', 'history', 'liked', 'queue'].forEach(tab => {
        const el = document.getElementById(`libTab${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
        if (el) el.classList.toggle('active', state.libraryTab === tab);
      });
      const map = { saved: state.savedIds, history: state.historyIds, liked: state.likedIds, queue: state.queueIds };
      const vids = (map[state.libraryTab] || []).map(id => state.videos.find(v => v.id === id)).filter(Boolean);
      const grid = document.getElementById('libraryGrid');
      grid.innerHTML = vids.length ? vids.map(buildVideoCardHtml).join('') : `<div class="col-span-full glass-panel p-8 text-center text-sm t-muted">${t('emptyList')}</div>`;
      attachCardListeners(grid);
    }

    function getDefaultCommentsForVideo(_v) {
      // V29: Zero fake comments or fake dates — only real YouTube comments (via API key) or real user-posted comments.
      return [];
    }


    window.__wmCommentsExpanded = false;
    window.__wmRealCommentsCache = {};

    function formatRealCommentDate(isoStr, isAr = true) {
      if (!isoStr) return '';
      const d = new Date(isoStr);
      if (Number.isNaN(d.getTime())) return '';
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const exact = `${y}/${m}/${day}`;
      const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
      const diffMin = Math.floor(diffSec / 60);
      const diffHr = Math.floor(diffMin / 60);
      const diffDay = Math.floor(diffHr / 24);
      const diffWeek = Math.floor(diffDay / 7);
      const diffMonth = Math.floor(diffDay / 30.4375);
      const diffYear = Math.floor(diffDay / 365.25);

      let rel = '';
      if (!isAr) {
        if (diffYear >= 1) rel = `${diffYear}y ago`;
        else if (diffMonth >= 1) rel = `${diffMonth}mo ago`;
        else if (diffWeek >= 1) rel = `${diffWeek}w ago`;
        else if (diffDay >= 1) rel = `${diffDay}d ago`;
        else if (diffHr >= 1) rel = `${diffHr}h ago`;
        else if (diffMin >= 1) rel = `${diffMin}m ago`;
        else rel = 'Just now';
      } else {
        if (diffYear >= 1) {
          if (diffYear === 1) rel = 'قبل سنة';
          else if (diffYear === 2) rel = 'قبل سنتين';
          else if (diffYear >= 3 && diffYear <= 10) rel = `قبل ${diffYear} سنوات`;
          else rel = `قبل ${diffYear} سنة`;
        } else if (diffMonth >= 1) {
          if (diffMonth === 1) rel = 'قبل شهر';
          else if (diffMonth === 2) rel = 'قبل شهرين';
          else if (diffMonth >= 3 && diffMonth <= 10) rel = `قبل ${diffMonth} أشهر`;
          else rel = `قبل ${diffMonth} شهر`;
        } else if (diffWeek >= 1) {
          if (diffWeek === 1) rel = 'قبل أسبوع';
          else if (diffWeek === 2) rel = 'قبل أسبوعين';
          else rel = `قبل ${diffWeek} أسابيع`;
        } else if (diffDay >= 1) {
          if (diffDay === 1) rel = 'قبل يوم';
          else if (diffDay === 2) rel = 'قبل يومين';
          else if (diffDay >= 3 && diffDay <= 10) rel = `قبل ${diffDay} أيام`;
          else rel = `قبل ${diffDay} يوم`;
        } else if (diffHr >= 1) {
          if (diffHr === 1) rel = 'قبل ساعة';
          else if (diffHr === 2) rel = 'قبل ساعتين';
          else if (diffHr >= 3 && diffHr <= 10) rel = `قبل ${diffHr} ساعات`;
          else rel = `قبل ${diffHr} ساعة`;
        } else if (diffMin >= 1) {
          if (diffMin === 1) rel = 'قبل دقيقة';
          else if (diffMin === 2) rel = 'قبل دقيقتين';
          else if (diffMin >= 3 && diffMin <= 10) rel = `قبل ${diffMin} دقائق`;
          else rel = `قبل ${diffMin} دقيقة`;
        } else {
          rel = 'الآن';
        }
      }
      return `${rel} • ${exact}`;
    }

    function renderCollapsibleCommentsToggle(listEl, totalCount, isAr, onToggle) {
      let btnWrap = document.getElementById('wmCommentsToggleWrap');
      if (totalCount <= 1) {
        if (btnWrap) btnWrap.remove();
        return;
      }
      if (!btnWrap) {
        btnWrap = document.createElement('div');
        btnWrap.id = 'wmCommentsToggleWrap';
        btnWrap.className = 'pt-1';
        listEl.insertAdjacentElement('afterend', btnWrap);
      }
      const expanded = !!window.__wmCommentsExpanded;
      const label = expanded
        ? (isAr ? 'إخفاء التعليقات (إظهار تعليق واحد)' : 'Show only 1 comment')
        : (isAr ? `عرض كل التعليقات (${totalCount})` : `Show all comments (${totalCount})`);
      btnWrap.innerHTML = `<button type="button" id="wmToggleAllCommentsBtn" class="water-pill w-full py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 border border-[#B8965A]/35 text-[#C9A96E]"><span>${label}</span></button>`;
      btnWrap.querySelector('#wmToggleAllCommentsBtn').addEventListener('click', () => {
        window.__wmCommentsExpanded = !window.__wmCommentsExpanded;
        onToggle();
      });
    }

    function renderCommentsSection(v) {
      const listEl = document.getElementById('commentsList');
      if (!listEl || !v) return;
      const isAr = state.lang === 'ar';
      const acc = state.accounts.find(a => a.id === state.activeAccountId) || state.accounts[0];
      const compAv = document.getElementById('commentComposerAvatar');
      if (compAv && acc) { compAv.textContent = (acc.name || 'ش').charAt(0); compAv.style.background = acc.color; }
      const cInput = document.getElementById('commentInput');
      if (cInput) cInput.placeholder = isAr ? `أضف تعليقاً باسم ${acc ? acc.name : 'حسابك'}...` : `Add a comment as ${acc ? acc.name : 'your account'}...`;

      if (!state.commentsByVideo[v.id]) state.commentsByVideo[v.id] = [];
      // Filter out any legacy saved fake demo comments (c1_/c2_/c3_)
      const list = state.commentsByVideo[v.id].filter(c => !/^c[123]_/.test(String(c.id || '')));
      if (state.commentSort === 'top') list.sort((a, b) => (b.likes || 0) - (a.likes || 0));

      document.getElementById('commentsCountBadge').textContent = String(list.length);
      document.getElementById('sortCommentsTop').classList.toggle('active', state.commentSort === 'top');
      document.getElementById('sortCommentsNew').classList.toggle('active', state.commentSort === 'new');

      // Don't overwrite already-loaded real YouTube API comments
      if (window.__wmRealCommentsCache[v.id] && window.__wmRealCommentsCache[v.id].length) return;

      if (!list.length) {
        listEl.innerHTML = `<div class="text-xs t-muted text-center py-4">${isAr ? 'لا توجد تعليقات حقيقية معروضة حالياً. أضف YouTube API Key في الإعدادات لجلب تعليقات YouTube الحقيقية مع تواريخها الدقيقة.' : 'No real comments loaded yet. Add your YouTube API Key in Settings to load real YouTube comments and dates.'}</div>`;
        renderCollapsibleCommentsToggle(listEl, 0, isAr, () => {});
        return;
      }

      const shownList = window.__wmCommentsExpanded ? list : list.slice(0, 1);
      listEl.innerHTML = shownList.map(c => {
        const realDate = c.publishedAt ? formatRealCommentDate(c.publishedAt, isAr) : (c.time || '');
        return `
        <div class="p-3.5 rounded-[20px] border border-[var(--glass-border-soft)] flex items-start gap-3" style="background: rgba(var(--glass-rgb), 0.34);">
          <div class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-[#FAF8F5] shrink-0" style="background:${c.color || '#162238'};">${escapeHtml(c.avatar || 'ش')}</div>
          <div class="flex-1 min-w-0 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold t-primary truncate">${escapeHtml(c.author)}</span>
              <span class="text-[10px] t-muted shrink-0 font-mono">${escapeHtml(realDate)}</span>
            </div>
            <p class="text-xs sm:text-sm t-secondary leading-relaxed break-words">${escapeHtml(c.text)}</p>
            <div class="flex items-center gap-2 pt-1">
              <button type="button" data-like-comment="${c.id}" class="water-pill min-h-0 px-2.5 py-1 text-[11px] font-semibold inline-flex items-center gap-1 ${c.liked ? 'active-toggle' : ''}">
                <i data-lucide="thumbs-up" class="w-3.5 h-3.5"></i>
                <span class="font-mono">${c.likes}</span>
              </button>
            </div>
          </div>
        </div>`;
      }).join('');

      listEl.querySelectorAll('[data-like-comment]').forEach(btn => btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-like-comment');
        const target = (state.commentsByVideo[v.id] || []).find(x => x.id === cid);
        if (!target) return;
        target.liked = !target.liked;
        target.likes += target.liked ? 1 : -1;
        savePrefs();
        renderCommentsSection(v);
        refreshIcons();
      }));

      renderCollapsibleCommentsToggle(listEl, list.length, isAr, () => {
        renderCommentsSection(v);
        refreshIcons();
      });
    }

    function normalizeArabicText(str) {
      return String(str || '').toLowerCase()
        .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
        .replace(/[ً-ٟ]/g, '');
    }

    function renderAccountTopBar() {
      const acc = state.accounts.find(a => a.id === state.activeAccountId) || state.accounts[0];
      if (!acc) return;
      const av = document.getElementById('topAccountAvatar');
      const nm = document.getElementById('topAccountName');
      if (av) { av.textContent = (acc.name || 'ش').charAt(0); av.style.background = acc.color; }
      if (nm) nm.textContent = acc.name;
    }

    function renderAccountModal() {
      const wrap = document.getElementById('accountsListWrap');
      if (!wrap) return;
      const isAr = state.lang === 'ar';
      wrap.innerHTML = state.accounts.map(acc => {
        const active = acc.id === state.activeAccountId;
        const hCount = (acc.historyIds || []).length;
        const sCount = (acc.subscribedChannels || []).length;
        return `
          <div class="glass-panel p-3.5 flex items-center justify-between gap-3 ${active ? 'border-[#B8965A]' : ''}">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-[#FAF8F5] shrink-0" style="background:${acc.color};">${escapeHtml((acc.name || 'ش').charAt(0))}</div>
              <div class="min-w-0">
                <div class="text-sm font-bold t-primary truncate">${escapeHtml(acc.name)}</div>
                <div class="text-[11px] t-muted truncate" dir="ltr">${escapeHtml(acc.email)}</div>
                <div class="text-[10px] t-secondary mt-0.5">${hCount} ${isAr ? 'في السجل' : 'in history'} · ${sCount} ${isAr ? 'اشتراك' : 'subs'}</div>
              </div>
            </div>
            <button type="button" data-switch-acc="${acc.id}" class="${active ? 'water-pill active-toggle' : 'brand-btn'} px-3.5 py-1.5 text-xs font-semibold shrink-0">
              ${active ? (isAr ? 'نشط' : 'Active') : (isAr ? 'تبديل' : 'Switch')}
            </button>
          </div>`;
      }).join('');
      wrap.querySelectorAll('[data-switch-acc]').forEach(b => b.addEventListener('click', () => {
        switchAccount(b.getAttribute('data-switch-acc'));
      }));
    }

    function openAccountModal() {
      renderAccountModal();
      document.getElementById('accountModal').classList.remove('hidden');
      refreshIcons();
    }

    async function runInAppYouTubeSearch(rawQuery) {
      const q = (rawQuery || '').trim();
      state.searchQuery = q;
      if (!q) {
        state.liveSearchResults = [];
        state.isSearchingLive = false;
        renderSearchView();
        return;
      }
      if (parseYouTubeId(q)) {
        await loadCustomYouTubeUrl(q);
        return;
      }
      if (!state.recentSearches.includes(q)) {
        state.recentSearches.unshift(q);
        state.recentSearches = state.recentSearches.slice(0, 6);
        savePrefs();
      }

      state.isSearchingLive = true;
      state.liveSearchResults = [];
      renderSearchView();

      const results = [];
      const seen = new Set();
      const pushUnique = (item) => {
        if (!item || !item.id || seen.has(item.id)) return;
        seen.add(item.id);
        results.push(item);
        if (!state.videos.some(v => v.id === item.id)) state.videos.push(item);
      };

      if (state.ytApiKey) {
        try {
          const ctrl = new AbortController();
          const tid = setTimeout(() => ctrl.abort(), 4500);
          const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(q)}&key=${encodeURIComponent(state.ytApiKey)}`;
          const res = await fetch(url, { signal: ctrl.signal });
          clearTimeout(tid);
          if (res.ok) {
            const data = await res.json();
            (data.items || []).forEach(it => {
              const vid = it.id && it.id.videoId;
              const sn = it.snippet || {};
              if (vid) {
                pushUnique({
                  id: vid,
                  titleAr: sn.title || 'فيديو يوتيوب',
                  titleEn: sn.title || 'YouTube Video',
                  channel: sn.channelTitle || 'YouTube',
                  avatar: (sn.channelTitle || 'YT').slice(0, 2).toUpperCase(),
                  category: 'documentaries',
                  duration: 'HD',
                  publishedAr: 'يوتيوب • بحث مباشر',
                  publishedEn: 'YouTube • Live Search',
                  tint: '#162238'
                });
              }
            });
          }
        } catch (e) {}
      }

      /* Official YouTube Data API v3 only — unofficial Piped proxies removed */

      state.liveSearchResults = results;
      state.isSearchingLive = false;
      renderSearchView();
    }

    function renderSearchView() {
      const isAr = state.lang === 'ar';
      const q = state.searchQuery.trim().toLowerCase();
      const clrBtn = document.getElementById('clearSearchBtn');
      if (clrBtn) { clrBtn.classList.toggle('hidden', !q); clrBtn.classList.toggle('inline-flex', !!q); }

      const filters = [
        { id: 'all', ar: 'الكل', en: 'All' },
        { id: 'documentaries', ar: 'وثائقيات', en: 'Docs' },
        { id: 'culture', ar: 'سينما وثقافة', en: 'Culture' },
        { id: 'science', ar: 'علوم وتقنية', en: 'Science' },
        { id: 'calm', ar: 'طبيعة 4K', en: '4K Nature' }
      ];
      const fWrap = document.getElementById('searchFilterPills');
      if (fWrap) {
        fWrap.innerHTML = filters.map(f => `<button type="button" data-sfilt="${f.id}" class="water-pill ${state.searchFilter === f.id ? 'active' : ''} px-3 py-1 text-xs font-semibold">${isAr ? f.ar : f.en}</button>`).join('');
        fWrap.querySelectorAll('[data-sfilt]').forEach(b => b.addEventListener('click', () => { state.searchFilter = b.getAttribute('data-sfilt'); renderSearchView(); }));
      }

      const recWrap = document.getElementById('recentSearchesWrap');
      if (recWrap) {
        if (!q && state.recentSearches.length) {
          recWrap.classList.remove('hidden');
          recWrap.innerHTML = `<span class="text-[11px] t-muted me-1">${isAr ? 'عمليات بحث سريعة:' : 'Quick searches:'}</span>` +
            state.recentSearches.map(rs => `<button type="button" data-quick-search="${escapeHtml(rs)}" class="water-pill px-3 py-1 text-[11px] font-medium">${escapeHtml(rs)}</button>`).join('');
          recWrap.querySelectorAll('[data-quick-search]').forEach(b => b.addEventListener('click', () => {
            const val = b.getAttribute('data-quick-search');
            document.getElementById('searchInput').value = val;
            runInAppYouTubeSearch(val);
          }));
        } else recWrap.classList.add('hidden');
      }

      const nq = normalizeArabicText(q);
      const localMatches = state.videos.filter(v => {
        const catOk = state.searchFilter === 'all' || v.category === state.searchFilter;
        const hay = normalizeArabicText(`${v.titleAr || ''} ${v.titleEn || ''} ${v.channel || ''} ${v.publishedAr || ''} ${v.publishedEn || ''}`);
        const qOk = !nq || nq.split(/\s+/).every(tok => hay.includes(tok));
        return catOk && qOk;
      });

      const merged = [];
      const seen = new Set();
      [...state.liveSearchResults, ...localMatches].forEach(v => {
        if (v && v.id && !seen.has(v.id)) { seen.add(v.id); merged.push(v); }
      });

      const banner = document.getElementById('searchStatusBanner');
      const liveBadge = document.getElementById('searchLiveBadge');
      if (state.isSearchingLive) {
        banner.classList.remove('hidden');
        document.getElementById('searchStatusText').textContent = isAr ? `جاري البحث في يوتيوب عن "${state.searchQuery}"...` : `Searching YouTube for "${state.searchQuery}"...`;
        if (liveBadge) liveBadge.textContent = '';
      } else if (q) {
        banner.classList.remove('hidden');
        document.getElementById('searchStatusText').textContent = `${merged.length} ${t('videosCount')} — "${state.searchQuery}"`;
        if (liveBadge) liveBadge.textContent = state.liveSearchResults.length ? (isAr ? 'نتائج يوتيوب مباشرة' : 'Live YouTube results') : (isAr ? 'نتائج داخل التطبيق (أضف مفتاح API للبحث الشامل)' : 'In-app results');
      } else {
        banner.classList.add('hidden');
        if (liveBadge) liveBadge.textContent = '';
      }

      const grid = document.getElementById('searchResultsGrid');
      grid.innerHTML = merged.length
        ? merged.map(buildVideoCardHtml).join('')
        : `<div class="col-span-full glass-panel p-8 text-center text-sm t-muted">${isAr ? 'لا توجد نتائج مطابقة — جرّب كلمة أخرى أو الصق رابط يوتيوب مباشر.' : 'No matching videos — try another keyword or paste a YouTube link.'}</div>`;
      attachCardListeners(grid);
      refreshIcons();
    }

    function renderMiniAndControlCenter(forceReload = false) {
      const dock = document.getElementById('miniPlayerDock');
      const curV = state.videos.find(v => v.id === state.currentVideoId);
      document.getElementById('ccNowPlayingTitle').textContent = curV ? getVideoTitle(curV) : t('pausedLabel');
      document.getElementById('ccAmbientBtn').classList.toggle('on-oud', state.isAmbient);
      document.getElementById('ccAudioBtn').classList.toggle('on-plum', state.isAudioMode);
      document.getElementById('ccShieldBtn').classList.toggle('on-plum', state.adShield);
      document.getElementById('ccFocusPill').classList.toggle('active-toggle', state.isFocusMode);
      updateSleepUI();
      applyBrightness();

      if (state.isMiniPlayer && state.currentVideoId && state.activeView !== 'watch') {
        dock.classList.remove('hidden');
        document.getElementById('miniPlayerTitle').textContent = curV ? getVideoTitle(curV) : '';
        mountPlayerInto('miniPlayerMount', forceReload);
      } else dock.classList.add('hidden');
    }

    function renderAll(forceReload = false) {
      renderThemeAndLang();
      renderAccountTopBar();
      renderViewsVisibility();
      if (state.activeView === 'home') renderHomeFeed();
      if (state.activeView === 'watch') renderWatchView(forceReload);
      if (state.activeView === 'subscriptions') renderSubscriptions();
      if (state.activeView === 'library') renderLibrary();
      if (state.activeView === 'search') renderSearchView();
      renderMiniAndControlCenter(forceReload);
      syncPlayPauseIcons();
      refreshIcons();
    }

    function bindEvents() {
      document.getElementById('brandHomeBtn').addEventListener('click', () => setView('home'));
      document.getElementById('backToFeedBtn').addEventListener('click', () => setView('home'));
      document.getElementById('heroPlayFeaturedBtn').addEventListener('click', () => playVideo(state.videos[0].id, true));
      document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
      document.getElementById('ccThemeBtn').addEventListener('click', toggleTheme);

      // Dedicated Standalone Settings Window
      const swOverlay = document.getElementById('settingsWindowOverlay');
      const openSettingsWin = () => {
        document.getElementById('controlCenterOverlay').classList.add('hidden');
        renderSettingsWindow();
        swOverlay.classList.remove('hidden');
        refreshIcons();
      };
      const closeSettingsWin = () => swOverlay.classList.add('hidden');
      document.getElementById('openSettingsWindowBtn').addEventListener('click', openSettingsWin);
      document.getElementById('ccOpenFullSettingsBtn').addEventListener('click', openSettingsWin);
      document.getElementById('closeSettingsWindowBtn').addEventListener('click', closeSettingsWin);
      swOverlay.addEventListener('click', (e) => { if (e.target === swOverlay) closeSettingsWin(); });

      // Quick Control Center
      const cc = document.getElementById('controlCenterOverlay');
      const openCc = () => { renderMiniAndControlCenter(false); cc.classList.remove('hidden'); refreshIcons(); };
      const closeCc = () => cc.classList.add('hidden');
      document.getElementById('openControlCenterBtn').addEventListener('click', openCc);
      document.getElementById('heroOpenCcBtn').addEventListener('click', openCc);
      document.getElementById('closeControlCenterBtn').addEventListener('click', closeCc);
      cc.addEventListener('click', (e) => { if (e.target === cc) closeCc(); });

      document.getElementById('ccPlayBtn').addEventListener('click', togglePlayPause);
      document.getElementById('ccPrevBtn').addEventListener('click', () => seekRelative(-10));
      document.getElementById('ccNextBtn').addEventListener('click', () => seekRelative(10));
      document.getElementById('ccAmbientBtn').addEventListener('click', () => { state.isAmbient = !state.isAmbient; renderAll(false); });
      document.getElementById('ccAudioBtn').addEventListener('click', () => { if (!state.currentVideoId) playVideo(state.videos[0].id, true); state.isAudioMode = !state.isAudioMode; closeCc(); setView('watch'); });
      document.getElementById('ccShieldBtn').addEventListener('click', () => { state.adShield = !state.adShield; savePrefs(); renderAll(false); });
      document.getElementById('ccSleepBtn').addEventListener('click', cycleSleepTimer);
      document.getElementById('ccFocusPill').addEventListener('click', () => { state.isFocusMode = !state.isFocusMode; showToast(state.isFocusMode ? t('toastFocusOn') : t('toastFocusOff')); renderAll(false); });

      const triggerPip = () => {
        closeCc();
        if (!state.currentVideoId) { playVideo(state.videos[0].id, false); state.isMiniPlayer = true; renderAll(true); return; }
        state.isMiniPlayer = !state.isMiniPlayer;
        if (state.isMiniPlayer && state.activeView === 'watch') state.activeView = 'home';
        else if (!state.isMiniPlayer) state.activeView = 'watch';
        renderAll(false);
      };
      document.getElementById('ccPipMiniBtn').addEventListener('click', triggerPip);
      document.getElementById('watchMinimizeBtn').addEventListener('click', triggerPip);

      bindVerticalSlider('ccVolumeSlider', 0, 100, (v) => applyVolume(v));
      bindVerticalSlider('ccBrightSlider', 22, 100, (v) => { state.brightness = Math.round(v); applyBrightness(); });
      bindVerticalSlider('ccAlphaSlider', 0.22, 0.90, (v) => { state.glassAlpha = v; applyGlassVars(); savePrefs(); });

      // URL Modal
      const urlModal = document.getElementById('urlModal');
      const urlInput = document.getElementById('urlModalInput');
      const openUrl = () => { urlModal.classList.remove('hidden'); setTimeout(() => urlInput.focus(), 50); };
      const closeUrl = () => { urlModal.classList.add('hidden'); urlInput.value = ''; };
      document.getElementById('openUrlModalBtn').addEventListener('click', openUrl);
      document.getElementById('closeUrlModalBtn').addEventListener('click', closeUrl);
      document.getElementById('cancelUrlModalBtn').addEventListener('click', closeUrl);
      urlModal.addEventListener('click', (e) => { if (e.target === urlModal) closeUrl(); });
      document.getElementById('urlModalForm').addEventListener('submit', async (e) => { e.preventDefault(); if (await loadCustomYouTubeUrl(urlInput.value)) closeUrl(); });

      // Player HUD
      document.getElementById('hudPlayPauseBtn').addEventListener('click', togglePlayPause);
      document.getElementById('miniPlayPauseBtn').addEventListener('click', togglePlayPause);
      document.getElementById('hudSeekBackBtn').addEventListener('click', () => seekRelative(-10));
      document.getElementById('hudSeekFwdBtn').addEventListener('click', () => seekRelative(10));
      document.getElementById('hudAbLoopBtn').addEventListener('click', cycleAbLoop);
      document.getElementById('hudAudioBtn').addEventListener('click', () => { state.isAudioMode = !state.isAudioMode; renderWatchView(false); refreshIcons(); });
      document.getElementById('hudLockBtn').addEventListener('click', () => { state.isLocked = true; showToast(t('toastLocked')); renderWatchView(false); refreshIcons(); });
      document.getElementById('unlockPlayerBtn').addEventListener('click', () => { state.isLocked = false; showToast(t('toastUnlocked')); renderWatchView(false); showHudTemporarily(); refreshIcons(); });
      document.getElementById('hudZoomPill').addEventListener('click', () => { state.isZoomFill = !state.isZoomFill; renderWatchView(false); });
      document.getElementById('hudFullscreenBtn').addEventListener('click', () => { const st = document.getElementById('playerStage'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (st.requestFullscreen) st.requestFullscreen().catch(() => {}); });
      document.getElementById('hudCcBtn').addEventListener('click', () => {
        if (state.isCaptions) {
          setRealCaptions('');
        } else {
          const preferred = (state.captionTracks && state.captionTracks.length)
            ? (state.captionTracks.find(tr => tr.languageCode === state.lang)?.languageCode || state.captionTracks[0].languageCode)
            : (state.lang === 'ar' ? 'ar' : 'en');
          setRealCaptions(preferred);
        }
      });

      const pSheet = document.getElementById('playerSettingsSheet');
      const openPSheet = () => { syncRealPlayerCapabilities(); pSheet.classList.remove('hidden'); refreshIcons(); };
      const closePSheet = () => { pSheet.classList.add('hidden'); showHudTemporarily(); };
      document.getElementById('hudSettingsBtn').addEventListener('click', openPSheet);
      document.getElementById('hudQualityPill').addEventListener('click', openPSheet);
      document.getElementById('hudSpeedPill').addEventListener('click', openPSheet);
      document.getElementById('closePlayerSettingsBtn').addEventListener('click', closePSheet);
      pSheet.addEventListener('click', (e) => { if (e.target === pSheet) closePSheet(); });
      document.getElementById('sheetLoopBtn').addEventListener('click', () => { state.isLoop = !state.isLoop; renderWatchView(false); });
      document.getElementById('sheetSleepBtn').addEventListener('click', cycleSleepTimer);

      const seekSlider = document.getElementById('seekSlider');
      seekSlider.addEventListener('pointerdown', () => { isScrubbing = true; });
      seekSlider.addEventListener('input', () => {
        const val = Number(seekSlider.value);
        document.getElementById('timeCurrentLabel').textContent = formatTime(val);
        if (ytPlayer && typeof ytPlayer.seekTo === 'function') ytPlayer.seekTo(val, false);
      });
      seekSlider.addEventListener('change', () => {
        isScrubbing = false;
        if (ytPlayer && typeof ytPlayer.seekTo === 'function') ytPlayer.seekTo(Number(seekSlider.value), true);
        showHudTemporarily();
      });

      // Instant Keyboard Controls when watching
      document.addEventListener('keydown', (e) => {
        if (state.activeView !== 'watch' || !state.currentVideoId) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || state.isLocked) return;
        if (e.code === 'Space' || e.key === 'k' || e.key === 'K') { e.preventDefault(); togglePlayPause(); }
        else if (e.code === 'ArrowRight' || e.key === 'l' || e.key === 'L') { e.preventDefault(); seekRelative(10); }
        else if (e.code === 'ArrowLeft' || e.key === 'j' || e.key === 'J') { e.preventDefault(); seekRelative(-10); }
        else if (e.code === 'ArrowUp') { e.preventDefault(); applyVolume(state.volume + 10); showGestureFeedback('volume-2', `${state.volume}%`); }
        else if (e.code === 'ArrowDown') { e.preventDefault(); applyVolume(state.volume - 10); showGestureFeedback(state.volume === 0 ? 'volume-x' : 'volume-2', `${state.volume}%`); }
        else if (e.key === 'c' || e.key === 'C') { e.preventDefault(); document.getElementById('hudCcBtn').click(); }
      });

      // Watch meta actions
      document.getElementById('watchAmbientBtn').addEventListener('click', () => { state.isAmbient = !state.isAmbient; renderWatchView(false); });
      document.getElementById('watchTheaterBtn').addEventListener('click', () => { state.isTheater = !state.isTheater; renderWatchView(false); });
      document.getElementById('subscribeBtn').addEventListener('click', () => { const v = state.videos.find(x => x.id === state.currentVideoId); if (v) { toggleIdInList('subscribedChannels', v.channel); renderWatchView(false); } });
      document.getElementById('likeBtn').addEventListener('click', () => {
        if (!state.currentVideoId) return;
        state.dislikedIds = state.dislikedIds.filter(id => id !== state.currentVideoId);
        toggleIdInList('likedIds', state.currentVideoId);
        renderWatchView(false);
      });
      document.getElementById('dislikeBtn').addEventListener('click', () => {
        if (!state.currentVideoId) return;
        state.likedIds = state.likedIds.filter(id => id !== state.currentVideoId);
        const idx = state.dislikedIds.indexOf(state.currentVideoId);
        if (idx >= 0) state.dislikedIds.splice(idx, 1);
        else state.dislikedIds.push(state.currentVideoId);
        savePrefs();
        renderWatchView(false);
      });
      document.getElementById('sortCommentsTop').addEventListener('click', () => { state.commentSort = 'top'; const v = state.videos.find(x => x.id === state.currentVideoId); if (v) { renderCommentsSection(v); refreshIcons(); } });
      document.getElementById('sortCommentsNew').addEventListener('click', () => { state.commentSort = 'new'; const v = state.videos.find(x => x.id === state.currentVideoId); if (v) { renderCommentsSection(v); refreshIcons(); } });
      document.getElementById('commentForm').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!state.currentVideoId) return;
        const inp = document.getElementById('commentInput');
        const txt = inp.value.trim();
        if (!txt) return;
        const acc = state.accounts.find(a => a.id === state.activeAccountId) || state.accounts[0];
        if (!state.commentsByVideo[state.currentVideoId]) {
          const v = state.videos.find(x => x.id === state.currentVideoId);
          state.commentsByVideo[state.currentVideoId] = v ? getDefaultCommentsForVideo(v) : [];
        }
        state.commentsByVideo[state.currentVideoId].unshift({
          id: 'u_' + Date.now(),
          author: acc ? acc.name : (state.lang === 'ar' ? 'أنت' : 'You'),
          avatar: acc ? (acc.name || 'ش').charAt(0) : 'ش',
          color: acc ? acc.color : '#162238',
          publishedAt: new Date().toISOString(),
          text: txt,
          likes: 1,
          liked: true
        });
        inp.value = '';
        savePrefs();
        const v = state.videos.find(x => x.id === state.currentVideoId);
        if (v) { renderCommentsSection(v); refreshIcons(); }
      });
      document.getElementById('saveBtn').addEventListener('click', () => { if (!state.currentVideoId) return; const a = toggleIdInList('savedIds', state.currentVideoId); showToast(a ? t('toastSaved') : t('toastUnsaved')); renderWatchView(false); });
      document.getElementById('addQueueBtn').addEventListener('click', () => { if (!state.currentVideoId) return; if (!state.queueIds.includes(state.currentVideoId)) { state.queueIds.push(state.currentVideoId); savePrefs(); } showToast(t('toastAddedQueue')); });
      document.getElementById('copyLinkBtn').addEventListener('click', () => { if (state.currentVideoId) copyText(`https://www.youtube.com/watch?v=${state.currentVideoId}`); });

      document.getElementById('noteForm').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!state.currentVideoId) return;
        const inp = document.getElementById('noteInput');
        const txt = inp.value.trim();
        if (!txt) return;
        let sec = 0;
        try { if (ytPlayer && typeof ytPlayer.getCurrentTime === 'function') sec = Math.floor(ytPlayer.getCurrentTime() || 0); } catch (err) {}
        if (!state.notesByVideo[state.currentVideoId]) state.notesByVideo[state.currentVideoId] = [];
        state.notesByVideo[state.currentVideoId].unshift({ sec, text: txt });
        savePrefs(); inp.value = ''; renderWatchView(false); refreshIcons();
      });

      // Mini-Player
      document.getElementById('expandMiniBtn').addEventListener('click', () => { state.isMiniPlayer = false; state.activeView = 'watch'; renderAll(false); });
      document.getElementById('closeMiniBtn').addEventListener('click', () => { destroyPlayer(); renderAll(false); });

      // Library Tabs
      ['saved', 'history', 'liked', 'queue'].forEach(tab => {
        document.getElementById(`libTab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).addEventListener('click', () => { state.libraryTab = tab; renderLibrary(); refreshIcons(); });
      });

      // Search View (In-App Live Search)
      const sInput = document.getElementById('searchInput');
      sInput.addEventListener('input', () => { state.searchQuery = sInput.value; state.liveSearchResults = []; renderSearchView(); });
      document.getElementById('searchForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        await runInAppYouTubeSearch(sInput.value);
      });
      document.getElementById('clearSearchBtn').addEventListener('click', () => {
        sInput.value = ''; state.searchQuery = ''; state.liveSearchResults = []; renderSearchView(); sInput.focus();
      });
      document.getElementById('openApiKeyFromSearchBtn').addEventListener('click', () => {
        state.activeSettingsTab = 'accounts';
        renderSettingsWindow();
        document.getElementById('settingsWindowOverlay').classList.remove('hidden');
        refreshIcons();
      });

      // Multi-Account Modal & YouTube History Importer
      const accModal = document.getElementById('accountModal');
      document.getElementById('openAccountModalBtn').addEventListener('click', openAccountModal);
      document.getElementById('closeAccountModalBtn').addEventListener('click', () => accModal.classList.add('hidden'));
      accModal.addEventListener('click', (e) => { if (e.target === accModal) accModal.classList.add('hidden'); });
      document.getElementById('addAccountForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('newAccName').value.trim();
        const email = document.getElementById('newAccEmail').value.trim();
        const apiKey = document.getElementById('newAccApiKey').value.trim();
        if (!name || !email) return;
        const gradients = [
          'linear-gradient(135deg, #162238, #2B3B55)',
          'linear-gradient(135deg, #162238, #2B3B55)',
          'linear-gradient(135deg, #7D6342, #162238)'
        ];
        const newId = 'acc_' + Date.now();
        state.accounts.push({
          id: newId,
          name,
          email,
          color: gradients[state.accounts.length % gradients.length],
          apiKey,
          savedIds: [],
          likedIds: [],
          queueIds: [],
          historyIds: [],
          subscribedChannels: [],
          notesByVideo: {}
        });
        document.getElementById('newAccName').value = '';
        document.getElementById('newAccEmail').value = '';
        document.getElementById('newAccApiKey').value = '';
        switchAccount(newId);
      });

      document.getElementById('importHistoryInput').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            const arr = Array.isArray(parsed) ? parsed : [];
            let added = 0;
            arr.slice(0, 40).forEach(entry => {
              const url = entry.titleUrl || entry.url || '';
              const vid = parseYouTubeId(url);
              if (vid) {
                if (!state.videos.some(v => v.id === vid)) {
                  const title = (entry.title || 'فيديو يوتيوب').replace(/^Watched\s+/i, '');
                  const ch = (entry.subtitles && entry.subtitles[0] && entry.subtitles[0].name) ? entry.subtitles[0].name : 'YouTube';
                  state.videos.unshift({ id: vid, titleAr: title, titleEn: title, channel: ch, avatar: ch.slice(0, 2).toUpperCase(), category: 'documentaries', duration: 'HD', publishedAr: 'سجل يوتيوب المستورد', publishedEn: 'Imported YouTube History', tint: '#162238' });
                }
                if (!state.historyIds.includes(vid)) { state.historyIds.unshift(vid); added++; }
              }
            });
            savePrefs();
            renderAccountModal();
            if (state.activeView === 'library') renderLibrary();
            showToast(state.lang === 'ar' ? `تم استيراد ${added} فيديو إلى سجل حسابك` : `Imported ${added} videos to your account history`);
          } catch (err) {
            showToast(state.lang === 'ar' ? 'تعذر قراءة ملف JSON — تأكد أنه ملف سجل يوتيوب' : 'Could not parse JSON file');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });
      document.getElementById('closeSearchViewBtn').addEventListener('click', () => setView('home'));
    }

    // Live Session Watch Timer
    setInterval(() => {
      state.sessionSeconds += 1;
      const el = document.getElementById('sessionTimerDisplay');
      if (el) el.textContent = formatTime(state.sessionSeconds);
    }, 1000);

    function renderContinueWatching() {
      const wrap = document.getElementById('continueWatchingWrap');
      const grid = document.getElementById('continueWatchingGrid');
      if (!wrap || !grid) return;
      const entries = Object.entries(state.continueMap || {})
        .filter(([, p]) => p && p.time > 3 && p.duration > 10 && p.time < p.duration - 5)
        .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
        .slice(0, 8);
      if (!entries.length) { wrap.classList.add('hidden'); return; }
      wrap.classList.remove('hidden');
      grid.innerHTML = entries.map(([id, p]) => {
        const pct = Math.min(100, Math.round((p.time / p.duration) * 100));
        const title = state.lang === 'ar' ? (p.titleAr || id) : (p.titleEn || id);
        return `
          <div data-cw-play="${id}" class="water-card p-2 w-60 shrink-0 cursor-pointer">
            <div class="relative aspect-video rounded-[16px] overflow-hidden bg-[#162238]">
              <img src="${getThumbUrl(id)}" alt="${escapeHtml(title)}" loading="lazy" class="w-full h-full object-cover" onerror="this.style.display='none'" />
              <span class="absolute bottom-2 end-2 px-2 py-0.5 rounded-full bg-black/75 text-[10px] font-mono text-[#EFECE6]">${formatTime(p.time)}</span>
              <div class="absolute bottom-0 inset-x-0 h-1 bg-white/20"><div class="h-full bg-[#B8965A]" style="width:${pct}%"></div></div>
            </div>
            <div class="pt-2 px-1">
              <div class="text-xs font-semibold t-primary line-clamp-2">${escapeHtml(title)}</div>
              <div class="text-[10px] t-muted truncate mt-0.5">${escapeHtml(p.channel || 'YouTube')}</div>
            </div>
          </div>`;
      }).join('');
      grid.querySelectorAll('[data-cw-play]').forEach(el => el.addEventListener('click', () => playVideo(el.getAttribute('data-cw-play'), true)));
    }

    function renderShortsCommentsModal() {
      const item = SHORTS_FEED[state.shortsIndex] || SHORTS_FEED[0];
      const body = document.getElementById('shortsCommentsBody');
      if (!item || !body) return;
      if (!state.commentsByVideo[item.id]) state.commentsByVideo[item.id] = getDefaultCommentsForVideo(item);
      const list = state.commentsByVideo[item.id];
      body.innerHTML = list.map(c => `
        <div class="p-3 rounded-2xl border border-[var(--glass-border-soft)]" style="background: rgba(var(--glass-rgb), 0.4);">
          <div class="flex items-center justify-between text-[11px] mb-1">
            <strong class="t-primary">${escapeHtml(c.author)}</strong>
            <span class="t-muted">${escapeHtml(c.time)}</span>
          </div>
          <p class="text-xs t-secondary">${escapeHtml(c.text)}</p>
        </div>
      `).join('');
    }

    function renderShortsView() {
      const item = SHORTS_FEED[state.shortsIndex] || SHORTS_FEED[0];
      if (!item) return;
      const isAr = state.lang === 'ar';
      const mount = document.getElementById('shortsIframeMount');
      if (mount) {
        mount.innerHTML = `<iframe src="https://www.youtube.com/embed/${escapeHtml(item.id)}?autoplay=1&rel=0&playsinline=1&loop=1&playlist=${escapeHtml(item.id)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      }
      document.getElementById('shortsTitle').textContent = isAr ? item.titleAr : item.titleEn;
      document.getElementById('shortsChannel').textContent = item.channel;
      document.getElementById('shortsAvatar').textContent = item.channelShort;
      document.getElementById('shortsCounter').textContent = `${state.shortsIndex + 1} / ${SHORTS_FEED.length}`;
      const liked = state.likedIds.includes(item.id);
      const saved = state.savedIds.includes(item.id);
      const subbed = state.subscribedChannels.includes(item.channel);
      document.getElementById('shortsLikeBtn').classList.toggle('liked', liked);
      document.getElementById('shortsSaveBtn').classList.toggle('liked', saved);
      document.getElementById('shortsLikeCount').textContent = `${((item.likes + (liked ? 1 : 0)) / 1000).toFixed(1)}K`;
      document.getElementById('shortsSubBtn').textContent = subbed ? t('subscribed') : t('subscribe');
      refreshIcons();
    }

    function stepShorts(delta) {
      state.shortsIndex = (state.shortsIndex + delta + SHORTS_FEED.length) % SHORTS_FEED.length;
      renderShortsView();
    }

    function initShortsAndOAuth() {
      document.getElementById('fallbackRetryBtn')?.addEventListener('click', () => {
        document.getElementById('playerEmbedFallback')?.classList.add('hidden');
        if (state.currentVideoId) mountPlayerInto('mainPlayerMount', true);
      });

      document.getElementById('openShortsBtn')?.addEventListener('click', () => {
        setView('shorts');
        renderShortsView();
      });
      document.getElementById('shortsCloseBtn')?.addEventListener('click', () => {
        const m = document.getElementById('shortsIframeMount');
        if (m) m.innerHTML = '';
        setView('home');
      });
      document.getElementById('shortsPrevBtn')?.addEventListener('click', () => stepShorts(-1));
      document.getElementById('shortsNextBtn')?.addEventListener('click', () => stepShorts(1));
      document.getElementById('shortsLikeBtn')?.addEventListener('click', () => {
        const item = SHORTS_FEED[state.shortsIndex];
        if (!item) return;
        toggleIdInList('likedIds', item.id);
        renderShortsView();
      });
      document.getElementById('shortsCommentBtn')?.addEventListener('click', () => {
        renderShortsCommentsModal();
        document.getElementById('shortsCommentsModal')?.classList.remove('hidden');
        refreshIcons();
      });
      document.getElementById('closeShortsCommentsBtn')?.addEventListener('click', () => {
        document.getElementById('shortsCommentsModal')?.classList.add('hidden');
      });
      document.getElementById('shortsCommentForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const item = SHORTS_FEED[state.shortsIndex];
        const inp = document.getElementById('shortsCommentInput');
        const txt = (inp?.value || '').trim();
        if (!item || !txt) return;
        const acc = state.accounts.find(a => a.id === state.activeAccountId) || state.accounts[0];
        if (!state.commentsByVideo[item.id]) state.commentsByVideo[item.id] = getDefaultCommentsForVideo(item);
        state.commentsByVideo[item.id].unshift({ id: 'sc_' + Date.now(), author: acc ? acc.name : 'أنت', time: 'الآن', text: txt, likes: 1, liked: true });
        inp.value = '';
        savePrefs();
        renderShortsCommentsModal();
      });
      document.getElementById('shortsSaveBtn')?.addEventListener('click', () => {
        const item = SHORTS_FEED[state.shortsIndex];
        if (!item) return;
        const a = toggleIdInList('savedIds', item.id);
        showToast(a ? t('toastSaved') : t('toastUnsaved'));
        renderShortsView();
      });
      document.getElementById('shortsShareBtn')?.addEventListener('click', () => {
        const item = SHORTS_FEED[state.shortsIndex];
        if (item) copyText(`https://www.youtube.com/shorts/${item.id}`);
      });
      document.getElementById('shortsSubBtn')?.addEventListener('click', () => {
        const item = SHORTS_FEED[state.shortsIndex];
        if (!item) return;
        toggleIdInList('subscribedChannels', item.channel);
        renderShortsView();
      });
      document.getElementById('shortsOpenFullBtn')?.addEventListener('click', () => {
        const item = SHORTS_FEED[state.shortsIndex];
        if (!item) return;
        if (!state.videos.some(v => v.id === item.id)) {
          state.videos.unshift({ id: item.id, titleAr: item.titleAr, titleEn: item.titleEn, channel: item.channel, channelShort: item.channelShort, category: 'calm', duration: 'Short', publishedAr: 'YouTube Shorts', publishedEn: 'YouTube Shorts' });
        }
        const m = document.getElementById('shortsIframeMount');
        if (m) m.innerHTML = '';
        playVideo(item.id, true);
      });

      const stage = document.getElementById('shortsStage');
      if (stage) {
        let sy = 0;
        stage.addEventListener('touchstart', (e) => { if (e.touches.length === 1) sy = e.touches[0].clientY; }, { passive: true });
        stage.addEventListener('touchend', (e) => {
          if (!e.changedTouches.length) return;
          const dy = e.changedTouches[0].clientY - sy;
          if (Math.abs(dy) > 55) stepShorts(dy < 0 ? 1 : -1);
        }, { passive: true });
      }

      const cidInp = document.getElementById('oauthClientIdInput');
      const statusEl = document.getElementById('googleOAuthStatus');
      if (cidInp && state.oauthClientId) cidInp.value = state.oauthClientId;

      document.getElementById('googleOAuthSignInBtn')?.addEventListener('click', async () => {
        const clientId = (cidInp?.value || '').trim();
        if (!clientId.endsWith('.apps.googleusercontent.com')) {
          showToast('أدخل Google OAuth Web Client ID صحيح أولاً (ينتهي بـ .apps.googleusercontent.com)');
          return;
        }
        state.oauthClientId = clientId;
        savePrefs();
        if (statusEl) statusEl.textContent = 'جاري تحميل Google Identity Services...';

        const loadGis = () => new Promise((resolve, reject) => {
          if (window.google?.accounts?.oauth2) return resolve();
          const s = document.createElement('script');
          s.src = 'https://accounts.google.com/gsi/client';
          s.async = true;
          s.onload = resolve;
          s.onerror = () => reject(new Error('تعذّر تحميل مكتبة Google OAuth'));
          document.head.appendChild(s);
        });

        try {
          await loadGis();
          const tokenResp = await new Promise((resolve, reject) => {
            const client = window.google.accounts.oauth2.initTokenClient({
              client_id: clientId,
              scope: 'https://www.googleapis.com/auth/youtube.readonly',
              callback: (resp) => resp.error ? reject(new Error(resp.error)) : resolve(resp)
            });
            client.requestAccessToken({ prompt: 'select_account consent' });
          });

          state.oauthAccessToken = tokenResp.access_token;
          const headers = { Authorization: `Bearer ${state.oauthAccessToken}` };

          const chRes = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', { headers });
          const chData = await chRes.json();
          const ch = chData.items && chData.items[0];
          if (ch) {
            state.googleProfile = { id: ch.id, name: ch.snippet.title };
            const topName = document.getElementById('topAccountName');
            const topAv = document.getElementById('topAccountAvatar');
            if (topName) topName.textContent = ch.snippet.title;
            if (topAv) topAv.textContent = ch.snippet.title.charAt(0);
          }

          const subRes = await fetch('https://www.googleapis.com/youtube/v3/subscriptions?part=snippet&mine=true&maxResults=25', { headers });
          const subData = await subRes.json();
          const subNames = (subData.items || []).map(i => i.snippet?.title).filter(Boolean);
          if (subNames.length) state.subscribedChannels = [...new Set([...subNames, ...state.subscribedChannels])];

          const likeRes = await fetch('https://www.googleapis.com/youtube/v3/videos?part=snippet&myRating=like&maxResults=15', { headers });
          const likeData = await likeRes.json();
          (likeData.items || []).forEach(it => {
            if (!state.videos.some(v => v.id === it.id)) {
              state.videos.unshift({
                id: it.id, titleAr: it.snippet.title, titleEn: it.snippet.title,
                channel: it.snippet.channelTitle, channelShort: (it.snippet.channelTitle || 'YT').slice(0, 2),
                category: 'custom', duration: 'HD',
                publishedAr: 'من إعجابات حسابك في YouTube', publishedEn: 'Liked on your YouTube'
              });
            }
            if (!state.likedIds.includes(it.id)) state.likedIds.unshift(it.id);
          });

          savePrefs();
          renderAll(false);
          if (statusEl) statusEl.textContent = `تم الربط بنجاح ونقل ${subNames.length} اشتراك وإعجاباتك الحقيقية.`;
          showToast('تم ربط حسابك الحقيقي في YouTube بنجاح');
        } catch (err) {
          if (statusEl) statusEl.textContent = `تعذّر الربط: ${err.message}`;
          showToast(`تعذّر ربط Google: ${err.message}`);
        }
      });
    }


    function initWameedPowerPack() {
      // --- A. Cinema Video Filter & Brightness Studio ---
      const stage = document.getElementById('playerStage');
      const filterBtns = document.querySelectorAll('#videoFilterGroup button[data-vfilter]');
      const brightSlider = document.getElementById('vidBrightSlider');
      const brightVal = document.getElementById('vidBrightVal');

      const applyVideoVisuals = () => {
        if (!stage) return;
        const mode = state.videoFilter || 'normal';
        const br = Number(state.videoBrightness || 100);
        stage.classList.remove('wm-filter-normal', 'wm-filter-cinema', 'wm-filter-night', 'wm-filter-crisp');
        stage.classList.add('wm-filter-' + mode);
        stage.style.setProperty('--wm-vid-bright', String((br / 100).toFixed(2)));
        if (brightSlider) brightSlider.value = String(br);
        if (brightVal) brightVal.textContent = br + '%';
        filterBtns.forEach(b => b.classList.toggle('active', b.dataset.vfilter === mode));
      };
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          state.videoFilter = btn.dataset.vfilter;
          savePrefs();
          applyVideoVisuals();
          showToast('تم تطبيق فلتر المشاهدة: ' + btn.textContent.trim());
        });
      });
      brightSlider?.addEventListener('input', () => {
        state.videoBrightness = Number(brightSlider.value);
        applyVideoVisuals();
      });
      brightSlider?.addEventListener('change', () => savePrefs());
      applyVideoVisuals();

      // --- B. Timestamped Smart Bookmarks & Share at Timestamp ---
      if (!state.bookmarks || typeof state.bookmarks !== 'object') state.bookmarks = {};
      const fmtSec = (s) => {
        const t = Math.max(0, Math.floor(Number(s) || 0));
        const m = Math.floor(t / 60), r = t % 60;
        return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
      };
      const renderVideoBookmarks = () => {
        const wrap = document.getElementById('videoBookmarksWrap');
        const list = document.getElementById('videoBookmarksList');
        if (!wrap || !list) return;
        const vid = state.currentVideoId;
        const marks = (vid && state.bookmarks[vid]) ? state.bookmarks[vid] : [];
        if (!marks.length) { wrap.classList.add('hidden'); list.innerHTML = ''; return; }
        wrap.classList.remove('hidden');
        list.innerHTML = marks.map((m, idx) => `
          <span class="wm-bookmark-pill" data-jump="${m.sec}">
            <span class="inline-flex items-center gap-1">${window.wmIcon('timer','wm-ico-gold')} ${fmtSec(m.sec)}</span>
            <span class="opacity-80">${escapeHtml(m.label || 'لحظة')}</span>
            <button type="button" data-delmark="${idx}" class="opacity-60 hover:opacity-100 mr-1" title="حذف">×</button>
          </span>`).join('');
        list.querySelectorAll('[data-jump]').forEach(el => {
          el.addEventListener('click', (e) => {
            if (e.target.closest('[data-delmark]')) return;
            const sec = Number(el.dataset.jump || 0);
            if (typeof ytPlayer !== 'undefined' && ytPlayer?.seekTo) {
              ytPlayer.seekTo(sec, true);
              showToast('تم القفز إلى ' + fmtSec(sec));
            }
          });
        });
        list.querySelectorAll('[data-delmark]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = Number(btn.dataset.delmark);
            state.bookmarks[vid].splice(idx, 1);
            savePrefs();
            renderVideoBookmarks();
            updateWameedInsights();
          });
        });
      };
      document.getElementById('addBookmarkBtn')?.addEventListener('click', () => {
        const vid = state.currentVideoId;
        if (!vid) return;
        let sec = 0;
        try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.getCurrentTime) sec = Math.floor(ytPlayer.getCurrentTime()); } catch (_) {}
        if (!state.bookmarks[vid]) state.bookmarks[vid] = [];
        const label = 'لحظة #' + (state.bookmarks[vid].length + 1);
        state.bookmarks[vid].push({ sec, label });
        savePrefs();
        renderVideoBookmarks();
        updateWameedInsights();
        showToast('تم حفظ اللحظة عند ' + fmtSec(sec));
      });
      document.getElementById('shareTimestampBtn')?.addEventListener('click', async () => {
        const vid = state.currentVideoId;
        if (!vid) return;
        let sec = 0;
        try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.getCurrentTime) sec = Math.floor(ytPlayer.getCurrentTime()); } catch (_) {}
        const url = `https://youtu.be/${vid}${sec > 0 ? '?t=' + sec : ''}`;
        try { await navigator.clipboard.writeText(url); showToast('تم نسخ رابط اللحظة (' + fmtSec(sec) + ')'); }
        catch (_) { showToast(url); }
      });

      const _origPlayVideoPP = playVideo;
      playVideo = function(id, openWatch) {
        _origPlayVideoPP(id, openWatch);
        setTimeout(() => { renderVideoBookmarks(); applyVideoVisuals(); }, 120);
      };

      // --- C. YouTube oEmbed auto-title is already built into #urlModalForm ---

      // --- D. Zero-Key 3-in-1 Google Takeout Importer (CSV Subscriptions, JSON History, CSV Playlists) ---
      const zeroKeyInput = document.getElementById('zeroKeyTakeoutInput');
      const zeroKeyStatus = document.getElementById('zeroKeyStatus');
      zeroKeyInput?.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        let addedSubs = 0, addedVids = 0;
        for (const file of files) {
          const text = await file.text();
          if (file.name.toLowerCase().endsWith('.json')) {
            try {
              const arr = JSON.parse(text);
              if (Array.isArray(arr)) {
                arr.slice(0, 120).forEach(entry => {
                  const u = entry.titleUrl || '';
                  const m = u.match(/v=([A-Za-z0-9_-]{11})/);
                  if (!m) return;
                  const vid = m[1];
                  const title = (entry.title || 'فيديو من سجلك').replace(/^Watched\s+|^تمت مشاهدة\s+/i, '');
                  const ch = (entry.subtitles && entry.subtitles[0]?.name) || 'YouTube';
                  if (!state.videos.some(v => v.id === vid)) {
                    state.videos.unshift({ id: vid, titleAr: title, titleEn: title, channel: ch, channelShort: ch.slice(0, 2), category: 'custom', duration: 'HD', publishedAr: 'مستورد من Takeout', publishedEn: 'Imported from Takeout' });
                    addedVids++;
                  }
                  if (!state.historyIds.includes(vid)) state.historyIds.unshift(vid);
                });
              }
            } catch (_) {}
          } else if (file.name.toLowerCase().endsWith('.csv')) {
            const lines = text.split(/\r?\n/).filter(Boolean);
            const header = (lines[0] || '').toLowerCase();
            if (header.includes('channel title') || header.includes('channel id')) {
              lines.slice(1).forEach(line => {
                const cols = line.split(',');
                const chName = (cols[2] || cols[1] || '').replace(/^"|"$/g, '').trim();
                if (chName && !state.subscribedChannels.includes(chName)) {
                  state.subscribedChannels.unshift(chName);
                  addedSubs++;
                }
              });
            } else if (header.includes('video id')) {
              lines.slice(1, 80).forEach(line => {
                const vid = (line.split(',')[0] || '').replace(/^"|"$/g, '').trim();
                if (/^[A-Za-z0-9_-]{11}$/.test(vid) && !state.savedIds.includes(vid)) {
                  state.savedIds.unshift(vid);
                  if (!state.videos.some(v => v.id === vid)) {
                    state.videos.unshift({ id: vid, titleAr: 'فيديو من قائمتك (' + vid + ')', titleEn: 'Playlist Video (' + vid + ')', channel: 'YouTube Playlist', channelShort: 'PL', category: 'custom', duration: 'HD', publishedAr: 'من قائمة التشغيل', publishedEn: 'From Playlist' });
                  }
                  addedVids++;
                }
              });
            }
          }
        }
        savePrefs();
        renderAll(false);
        updateWameedInsights();
        const msg = `تم الاستيراد بنجاح بدون مفاتيح: ${addedSubs} اشتراك و${addedVids} فيديو.`;
        if (zeroKeyStatus) zeroKeyStatus.textContent = msg;
        showToast(msg);
        e.target.value = '';
      });

      // --- E. Personal Watch Insights + Daily Watch Timer + Full JSON Backup/Restore ---
      const todayKey = new Date().toISOString().slice(0, 10);
      if (!state.watchMinutesByDay || typeof state.watchMinutesByDay !== 'object') state.watchMinutesByDay = {};
      if (!state.dailyGoalMins) state.dailyGoalMins = 60;
      const goalSel = document.getElementById('dailyGoalSelect');
      if (goalSel) {
        goalSel.value = String(state.dailyGoalMins);
        goalSel.addEventListener('change', () => {
          state.dailyGoalMins = Number(goalSel.value || 60);
          savePrefs();
          updateWameedInsights();
        });
      }
      function updateWameedInsights() {
        const mins = Math.round(state.watchMinutesByDay[todayKey] || 0);
        const goal = Number(state.dailyGoalMins || 60);
        const pct = Math.min(100, Math.round((mins / Math.max(1, goal)) * 100));
        const markCount = Object.values(state.bookmarks || {}).reduce((a, b) => a + (Array.isArray(b) ? b.length : 0), 0)
          + Object.values(state.notes || {}).reduce((a, b) => a + (Array.isArray(b) ? b.length : 0), 0);
        const elMins = document.getElementById('statWatchMins');
        const elSubs = document.getElementById('statSubsCount');
        const elSaved = document.getElementById('statSavedCount');
        const elMarks = document.getElementById('statMarksCount');
        const elPct = document.getElementById('dailyGoalPct');
        const elBar = document.getElementById('dailyGoalBar');
        if (elMins) elMins.textContent = mins + ' د';
        if (elSubs) elSubs.textContent = String((state.subscribedChannels || []).length);
        if (elSaved) elSaved.textContent = String((state.savedIds || []).length);
        if (elMarks) elMarks.textContent = String(markCount);
        if (elPct) elPct.textContent = pct + '%';
        if (elBar) elBar.style.width = pct + '%';
      }
      setInterval(() => {
        try {
          if (typeof ytPlayer !== 'undefined' && ytPlayer?.getPlayerState && ytPlayer.getPlayerState() === 1) {
            state.watchMinutesByDay[todayKey] = (state.watchMinutesByDay[todayKey] || 0) + 0.5;
            savePrefs();
            updateWameedInsights();
          }
        } catch (_) {}
      }, 30000);
      updateWameedInsights();

      document.getElementById('exportBackupBtn')?.addEventListener('click', () => {
        const safeExport = { ...state, ytApiKey: '', oauthAccessToken: '' };
        const blob = new Blob([JSON.stringify(safeExport, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `wameed-backup-${todayKey}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
        showToast('تم تنزيل ملف النسخة الاحتياطية بنجاح');
      });
      document.getElementById('importBackupInput')?.addEventListener('change', async (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          const parsed = JSON.parse(await f.text());
          Object.assign(state, parsed);
          savePrefs();
          renderAll(false);
          updateWameedInsights();
          applyVideoVisuals();
          showToast('تمت استعادة نسختك الاحتياطية بالكامل');
        } catch (_) { showToast('ملف النسخة الاحتياطية غير صالح'); }
        e.target.value = '';
      });

      // --- F. Interactive Key & Zero-Key Guide Modal ---
      const keyGuideModal = document.getElementById('keyGuideModal');
      const openKeyGuide = (tab = 'nokey') => {
        if (!keyGuideModal) return;
        keyGuideModal.classList.remove('hidden');
        document.querySelectorAll('#keyGuideTabs button').forEach(b => b.classList.toggle('active', b.dataset.gtab === tab));
        ['nokey', 'apikey', 'oauth'].forEach(t => {
          document.getElementById('guideTab-' + t)?.classList.toggle('hidden', t !== tab);
        });
        if (window.lucide) lucide.createIcons();
      };
      document.getElementById('openKeyGuideBtn')?.addEventListener('click', () => openKeyGuide('nokey'));
      document.getElementById('closeKeyGuideBtn')?.addEventListener('click', () => keyGuideModal?.classList.add('hidden'));
      keyGuideModal?.addEventListener('click', (e) => { if (e.target === keyGuideModal) keyGuideModal.classList.add('hidden'); });
      document.querySelectorAll('#keyGuideTabs button').forEach(btn => {
        btn.addEventListener('click', () => openKeyGuide(btn.dataset.gtab));
      });
      document.addEventListener('click', (e) => {
        if (e.target.closest('#swOpenKeyGuideBtn')) openKeyGuide('apikey');
      });
      document.getElementById('guideJumpApiKeyBtn')?.addEventListener('click', () => {
        keyGuideModal?.classList.add('hidden');
        document.getElementById('openSettingsWindowBtn')?.click();
        setTimeout(() => {
          const accBtn = document.querySelector('#settingsCatRail button[data-cat="accounts"]');
          if (accBtn) accBtn.click();
          setTimeout(() => document.getElementById('swYtApiKeyInput')?.focus(), 120);
        }, 120);
      });
      document.getElementById('guideJumpOAuthBtn')?.addEventListener('click', () => {
        keyGuideModal?.classList.add('hidden');
        document.getElementById('accountModal')?.classList.remove('hidden');
        setTimeout(() => document.getElementById('oauthClientIdInput')?.focus(), 120);
      });

      // --- G. Quick Command Palette (Ctrl+K) ---
      const cmdModal = document.getElementById('commandPaletteModal');
      const cmdInput = document.getElementById('cmdSearchInput');
      const cmdList = document.getElementById('cmdResultsList');
      const quickActions = [
        { label: 'فتح YouTube Shorts العمودية', hint: 'شورتس', run: () => document.getElementById('openShortsBtn')?.click() },
        { label: 'دليل استخراج المفاتيح والبديل المجاني', hint: 'شرح', run: () => openKeyGuide('nokey') },
        { label: 'تشغيل رابط YouTube جديد (بدون مفتاح)', hint: 'رابط', run: () => document.getElementById('openUrlModalBtn')?.click() },
        { label: 'فتح نافذة الحساب والاستيراد من Takeout', hint: 'حساب', run: () => document.getElementById('accountModal')?.classList.remove('hidden') },
        { label: 'تبديل المظهر (الداكن / الفاتح)', hint: 'ثيم', run: () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; savePrefs(); renderThemeAndLang(); } },
        { label: 'فتح لوحة الإعدادات الكاملة', hint: 'إعدادات', run: () => document.getElementById('openSettingsWindowBtn')?.click() },
        { label: 'تنزيل نسخة احتياطية كاملة (JSON)', hint: 'نسخ', run: () => document.getElementById('exportBackupBtn')?.click() }
      ];
      const renderCmdResults = (q = '') => {
        if (!cmdList) return;
        const term = q.trim().toLowerCase();
        const actMatches = quickActions.filter(a => !term || a.label.toLowerCase().includes(term) || a.hint.includes(term));
        const vidMatches = (state.videos || []).filter(v => term && ((v.titleAr || '').toLowerCase().includes(term) || (v.channel || '').toLowerCase().includes(term))).slice(0, 6);
        const rows = [];
        actMatches.forEach((a, i) => rows.push(`<button type="button" class="wm-cmd-item" data-cmd-act="${i}"><span class="inline-flex items-center gap-1.5">${window.wmIcon('zap','wm-ico-gold')} ${escapeHtml(a.label)}</span><span class="text-[10px] text-[#C9A96E]">${a.hint}</span></button>`));
        vidMatches.forEach(v => rows.push(`<button type="button" class="wm-cmd-item" data-cmd-vid="${escapeHtml(v.id)}"><span class="truncate inline-flex items-center gap-1.5">${window.wmIcon('play','wm-ico-gold')} ${escapeHtml(v.titleAr || v.titleEn)}</span><span class="text-[10px] t-muted shrink-0">${escapeHtml(v.channel)}</span></button>`));
        cmdList.innerHTML = rows.length ? rows.join('') : '<div class="text-xs t-muted text-center py-4">لا توجد نتائج مطابقة</div>';
        cmdList.querySelectorAll('[data-cmd-act]').forEach(el => {
          el.addEventListener('click', () => {
            const idx = Number(el.dataset.cmdAct);
            cmdModal?.classList.add('hidden');
            actMatches[idx]?.run();
          });
        });
        cmdList.querySelectorAll('[data-cmd-vid]').forEach(el => {
          el.addEventListener('click', () => {
            cmdModal?.classList.add('hidden');
            playVideo(el.dataset.cmdVid, true);
          });
        });
      };
      const openCmd = () => {
        if (!cmdModal) return;
        cmdModal.classList.remove('hidden');
        if (cmdInput) { cmdInput.value = ''; cmdInput.focus(); }
        renderCmdResults('');
      };
            document.getElementById('closeCmdBtn')?.addEventListener('click', () => cmdModal?.classList.add('hidden'));
      cmdModal?.addEventListener('click', (e) => { if (e.target === cmdModal) cmdModal.classList.add('hidden'); });
      // deduplicated in V5 Intelligence Hub
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
        if (e.key === 'Escape') { cmdModal?.classList.add('hidden'); keyGuideModal?.classList.add('hidden'); }
      });
    }


    function initRealYouTubeV3() {
      const YT_KEY_STORAGE = 'wameed_yt_api_key';
      const YT_SUB_IDS_STORAGE = 'wameed_sub_channel_ids_v1';

      // Restore saved API key permanently so it's never lost
      const savedKey = localStorage.getItem(YT_KEY_STORAGE) || state.ytApiKey || '';
      if (savedKey) {
        state.ytApiKey = savedKey;
        localStorage.setItem(YT_KEY_STORAGE, savedKey);
      }

      // Contrast slider & 7 filters wiring
      const stage = document.getElementById('playerStage');
      const contrastSlider = document.getElementById('vidContrastSlider');
      const contrastVal = document.getElementById('vidContrastVal');
      const brightSlider = document.getElementById('vidBrightSlider');
      const brightVal2 = document.getElementById('vidBrightVal2');
      const syncV3Filters = () => {
        if (!stage) return;
        const mode = state.videoFilter || 'normal';
        const br = Number(state.videoBrightness || 100);
        const ct = Number(state.videoContrast || 100);
        stage.classList.remove('wm-filter-normal','wm-filter-cinema','wm-filter-night','wm-filter-crisp','wm-filter-hdr','wm-filter-bw','wm-filter-moody');
        stage.classList.add('wm-filter-' + mode);
        stage.style.setProperty('--wm-vid-bright', String((br / 100).toFixed(2)));
        stage.style.setProperty('--wm-vid-contrast', String((ct / 100).toFixed(2)));
        if (contrastSlider) contrastSlider.value = String(ct);
        if (contrastVal) contrastVal.textContent = ct + '%';
        if (brightVal2) brightVal2.textContent = br + '%';
        document.querySelectorAll('#videoFilterGroup button[data-vfilter]').forEach(b => b.classList.toggle('active', b.dataset.vfilter === mode));
      };
      contrastSlider?.addEventListener('input', () => { state.videoContrast = Number(contrastSlider.value); syncV3Filters(); });
      contrastSlider?.addEventListener('change', () => savePrefs());
      brightSlider?.addEventListener('input', () => { if (brightVal2) brightVal2.textContent = brightSlider.value + '%'; });
      syncV3Filters();

      const fmtNum = (n) => {
        const num = Number(n || 0);
        if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
        if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
        return String(num);
      };
      const fmtIsoDur = (iso) => {
        if (!iso) return 'HD';
        const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
        if (!m) return 'HD';
        const h = Number(m[1] || 0), min = Number(m[2] || 0), s = Number(m[3] || 0);
        return h ? `${h}:${String(min).padStart(2,'0')}:${String(s).padStart(2,'0')}` : `${min}:${String(s).padStart(2,'0')}`;
      };
      const linkifyText = (txt) => escapeHtml(txt || '').replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" class="text-[#C9A96E] underline">$1</a>');

      const updateConnectionUI = () => {
        const hasKey = Boolean(state.ytApiKey && state.ytApiKey.trim().length > 10);
        const topName = document.getElementById('topAccountName');
        const topAv = document.getElementById('topAccountAvatar');
        const badge = document.getElementById('ytConnBadge');
        const modalInp = document.getElementById('modalYtApiKeyInput');
        if (modalInp && hasKey && !modalInp.value) modalInp.value = state.ytApiKey;
        if (state.googleProfile?.name) {
          if (topName) topName.textContent = state.googleProfile.name;
          if (topAv) topAv.textContent = state.googleProfile.name.charAt(0);
        } else if (hasKey) {
          if (topName) topName.textContent = 'YouTube متصل';
          if (topAv) topAv.innerHTML = window.wmIcon('play','wm-ico-gold');
        } else {
          if (topName) topName.textContent = 'غير متصل';
          if (topAv) topAv.textContent = '○';
        }
        if (badge) {
          badge.textContent = hasKey ? 'متصل حقيقي' : 'غير متصل';
          badge.className = hasKey
            ? 'text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#B8965A]/25 text-[#C9A96E] border border-[#B8965A]/45 shrink-0'
            : 'text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/10 t-muted shrink-0';
        }
        // Hide confusing fake legacy accounts list when not needed
        const legacyAccWrap = document.getElementById('accountsListWrap');
        if (legacyAccWrap && !state.googleProfile) legacyAccWrap.classList.add('hidden');
      };

      async function ytFetch(endpoint, params = {}) {
        const key = (state.ytApiKey || localStorage.getItem(YT_KEY_STORAGE) || '').trim();
        if (!key) throw new Error('أدخل YouTube API Key أولاً');
        const qs = new URLSearchParams({ ...params, key });
        try {
          const r = await fetch(`https://www.googleapis.com/youtube/v3/${endpoint}?${qs.toString()}`);
          const data = await r.json();
          if (!r.ok || data.error) throw new Error(data.error?.message || `HTTP ${r.status}`);
          return data;
        } catch (err) {
          throw new Error(err?.message || 'تعذّر الاتصال بـ YouTube API');
        }
      }

      // Fetch real channel logos in batch and attach to videos
      async function attachChannelLogos(videos) {
        const chIds = [...new Set(videos.map(v => v.channelId).filter(Boolean))].slice(0, 40);
        if (!chIds.length) return;
        try {
          const res = await ytFetch('channels', { part: 'snippet,statistics', id: chIds.join(',') });
          const map = {};
          (res.items || []).forEach(c => {
            map[c.id] = {
              logo: c.snippet?.thumbnails?.default?.url || c.snippet?.thumbnails?.medium?.url || '',
              subs: c.statistics?.subscriberCount || ''
            };
          });
          videos.forEach(v => {
            if (v.channelId && map[v.channelId]) {
              v.channelLogo = map[v.channelId].logo;
              v.channelSubs = map[v.channelId].subs;
            }
          });
        } catch (_) {}
      }

      // Hydrate entire app with 100% REAL YouTube data & purge fake sample videos/comments
      async function hydrateRealYouTube(showFeedback = true) {
        const key = (state.ytApiKey || localStorage.getItem(YT_KEY_STORAGE) || '').trim();
        if (!key) return;
        const statusEl = document.getElementById('modalYtKeyStatus');
        if (statusEl) statusEl.textContent = 'جاري مسح البيانات التجريبية وجلب فيديوهات YouTube الحقيقية...';
        try {
          const collected = [];
          // V30 SMART DISCOVERY: Rotate pages, categories, subscribed channels, & user interests + avoid repeats
          const SEEN_KEY = 'wameed_seen_yt_ids_v1';
          const CYCLE_KEY = 'wameed_yt_refresh_cycle_v1';
          const TOKEN_KEY = 'wameed_yt_page_token_v1';
          let seenIds = [];
          try { seenIds = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch (_) {}
          const seenSet = new Set(seenIds);
          const prevIds = new Set((state.videos || []).map(v => v.id));

          let cycle = Number(localStorage.getItem(CYCLE_KEY) || '0') || 0;
          localStorage.setItem(CYCLE_KEY, String(cycle + 1));

          const activeRegion = (state.regionCode || localStorage.getItem('wameed_region') || 'SA').toUpperCase();
          const SMART_CATS = [
            { id: '0',  ar: 'الرائج',        en: 'Trending',      appCat: 'tech' },
            { id: '28', ar: 'علوم وتقنية',   en: 'Science & Tech', appCat: 'tech' },
            { id: '27', ar: 'تعليم وثقافة',  en: 'Education',     appCat: 'docs' },
            { id: '24', ar: 'ترفيه ومنوعات', en: 'Entertainment', appCat: 'cinema' },
            { id: '20', ar: 'ألعاب',         en: 'Gaming',        appCat: 'tech' },
            { id: '1',  ar: 'أفلام وأنيميشن', en: 'Film',         appCat: 'cinema' },
            { id: '17', ar: 'رياضة',         en: 'Sports',        appCat: 'nature' }
          ];
          const chosenCat = SMART_CATS[cycle % SMART_CATS.length];

          const mapVideoItem = (it, appCat = chosenCat.appCat) => ({
            id: it.id?.videoId || it.id,
            titleAr: it.snippet.title, titleEn: it.snippet.title,
            channel: it.snippet.channelTitle, channelId: it.snippet.channelId,
            channelShort: (it.snippet.channelTitle || 'YT').slice(0, 2),
            category: appCat,
            duration: it.contentDetails?.duration ? fmtIsoDur(it.contentDetails.duration) : 'HD',
            views: it.statistics?.viewCount ? fmtNum(it.statistics.viewCount) : '',
            likes: it.statistics?.likeCount ? fmtNum(it.statistics.likeCount) : '',
            description: it.snippet.description || '',
            publishedAr: `${it.statistics?.viewCount ? fmtNum(it.statistics.viewCount) + ' مشاهدة • ' : ''}${(it.snippet.publishedAt || '').slice(0, 10)}`,
            publishedEn: `${it.statistics?.viewCount ? fmtNum(it.statistics.viewCount) + ' views • ' : ''}${(it.snippet.publishedAt || '').slice(0, 10)}`,
            thumb: it.snippet.thumbnails?.high?.url || it.snippet.thumbnails?.medium?.url || ''
          });

          const addUnique = (vObj) => {
            if (!vObj || !vObj.id) return;
            if (!collected.some(x => x.id === vObj.id)) collected.push(vObj);
          };

          // 1) Rotate through ALL imported subscribed channels instead of always first 4
          let subChannelIds = [];
          try { subChannelIds = JSON.parse(localStorage.getItem(YT_SUB_IDS_STORAGE) || '[]'); } catch (_) {}
          if (subChannelIds.length) {
            const startSub = (cycle * 3) % subChannelIds.length;
            const rotatedSubs = [];
            for (let i = 0; i < Math.min(3, subChannelIds.length); i++) {
              rotatedSubs.push(subChannelIds[(startSub + i) % subChannelIds.length]);
            }
            for (const cid of rotatedSubs) {
              try {
                const sRes = await ytFetch('search', { part: 'snippet', channelId: cid, type: 'video', order: 'date', maxResults: 3 });
                (sRes.items || []).forEach(it => { if (it.id?.videoId) addUnique(mapVideoItem(it, 'subscribed')); });
              } catch (_) {}
            }
          }

          // 2) Paginated + category-rotated popular videos (never repeats page 1 blindly)
          let savedTokenMap = {};
          try { savedTokenMap = JSON.parse(localStorage.getItem(TOKEN_KEY) || '{}'); } catch (_) {}
          const tokenKey = `${activeRegion}_${chosenCat.id}`;
          const popParams = { part: 'snippet,statistics,contentDetails', chart: 'mostPopular', regionCode: activeRegion, maxResults: 24 };
          if (chosenCat.id !== '0') popParams.videoCategoryId = chosenCat.id;
          if (savedTokenMap[tokenKey]) popParams.pageToken = savedTokenMap[tokenKey];

          try {
            const pop = await ytFetch('videos', popParams);
            if (pop.nextPageToken) savedTokenMap[tokenKey] = pop.nextPageToken;
            else delete savedTokenMap[tokenKey];
            localStorage.setItem(TOKEN_KEY, JSON.stringify(savedTokenMap));
            (pop.items || []).forEach(it => addUnique(mapVideoItem(it, chosenCat.appCat)));
          } catch (_) {
            // Fallback to general chart if a specific category is unavailable in region
            try {
              const popFb = await ytFetch('videos', { part: 'snippet,statistics,contentDetails', chart: 'mostPopular', regionCode: activeRegion, maxResults: 24 });
              (popFb.items || []).forEach(it => addUnique(mapVideoItem(it, 'tech')));
            } catch (__) {}
          }

          // 3) Smart taste query from user's recent watch/search history (honors pauseSearchHistory)
          try {
            const histPaused = state.pauseSearchHistory === true;
            const queries = [];
            if (!histPaused && Array.isArray(state.searchHistory) && state.searchHistory.length) {
              queries.push(state.searchHistory[cycle % Math.min(5, state.searchHistory.length)]);
            }
            const smartFallbackTopics = ['وثائقي قصير عربي', 'تقنية ذكاء اصطناعي', 'تاريخ قصص', 'تصوير سينمائي', 'علوم فضاء', 'بودكاست عربي'];
            const q = queries[0] || smartFallbackTopics[cycle % smartFallbackTopics.length];
            const orderMode = (cycle % 2 === 0) ? 'date' : 'relevance';
            const tRes = await ytFetch('search', { part: 'snippet', q, type: 'video', order: orderMode, regionCode: activeRegion, maxResults: 8 });
            (tRes.items || []).forEach(it => { if (it.id?.videoId) addUnique(mapVideoItem(it, 'docs')); });
          } catch (_) {}

          // 4) Smart Fresh-First ordering: push previously seen & previous-feed videos down, shuffle fresh ones!
          const fresh = collected.filter(v => !seenSet.has(v.id) && !prevIds.has(v.id));
          const older = collected.filter(v => seenSet.has(v.id) || prevIds.has(v.id));
          const shuffleArr = (arr) => {
            for (let i = arr.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [arr[i], arr[j]] = [arr[j], arr[i]];
            }
            return arr;
          };
          const finalList = [...shuffleArr(fresh), ...shuffleArr(older)].slice(0, 30);
          collected.length = 0;
          finalList.forEach(v => collected.push(v));

          // Save seen IDs (keep last 250 so pool rotates smoothly without stalling)
          const nextSeen = [...fresh.map(v => v.id), ...seenIds].filter((v, idx, arr) => arr.indexOf(v) === idx).slice(0, 250);
          try { localStorage.setItem(SEEN_KEY, JSON.stringify(nextSeen)); } catch (_) {}
          window.__wmLastDiscoveryLabel = `${chosenCat.ar} • ${fresh.length} جديد`;

          await attachChannelLogos(collected);

          if (collected.length) {
            // PURGE ALL FAKE SAMPLE VIDEOS & FAKE COMMENTS!
            state.videos = collected;
            state.comments = {};
            state.realYouTubeActive = true;
            savePrefs();
            renderAll(false);
            updateConnectionUI();
            if (statusEl) statusEl.textContent = `تم التفعيل! تم جلب ${collected.length} فيديو حقيقي من YouTube ومسح البيانات التجريبية.`;
            if (showFeedback) showToast(`تم تحديث YouTube الذكي (${window.__wmLastDiscoveryLabel || collected.length + ' فيديو'})`);
          }
        } catch (err) {
          if (statusEl) statusEl.textContent = `خطأ في المفتاح: ${err.message}`;
          if (showFeedback) showToast(`تعذّر الاتصال بـ YouTube: ${err.message}`);
        }
      }

      // Save key from Account Modal OR Settings Window -> permanently persist & hydrate
      const handleSaveApiKey = async (rawKey) => {
        const k = (rawKey || '').trim();
        if (!k.startsWith('AIza')) {
          showToast('أدخل YouTube API Key صحيح (يبدأ بـ AIza...)');
          return;
        }
        state.ytApiKey = k;
        localStorage.setItem(YT_KEY_STORAGE, k);
        const swInp = document.getElementById('swYtApiKeyInput');
        const mInp = document.getElementById('modalYtApiKeyInput');
        if (swInp) swInp.value = k;
        if (mInp) mInp.value = k;
        savePrefs();
        updateConnectionUI();
        await hydrateRealYouTube(true);
      };

      document.getElementById('modalSaveYtKeyBtn')?.addEventListener('click', () => {
        handleSaveApiKey(document.getElementById('modalYtApiKeyInput')?.value);
      });
      document.addEventListener('click', (e) => {
        if (e.target.closest('#swSaveApiKeyBtn')) {
          const val = document.getElementById('swYtApiKeyInput')?.value;
          if (val && val.trim().startsWith('AIza')) {
            setTimeout(() => handleSaveApiKey(val), 80);
          }
        }
      });

      // Capture real Channel IDs when user imports Takeout subscriptions.csv
      document.getElementById('zeroKeyTakeoutInput')?.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        const ids = [];
        for (const f of files) {
          if (f.name.toLowerCase().endsWith('.csv')) {
            const lines = (await f.text()).split(/\r?\n/);
            lines.slice(1).forEach(line => {
              const cid = (line.split(',')[0] || '').replace(/^"|"$/g, '').trim();
              if (/^UC[A-Za-z0-9_-]{20,}$/.test(cid)) ids.push(cid);
            });
          }
        }
        if (ids.length) {
          localStorage.setItem(YT_SUB_IDS_STORAGE, JSON.stringify([...new Set(ids)]));
          if (state.ytApiKey) setTimeout(() => hydrateRealYouTube(true), 400);
        }
      });

      // --- Real Video Details + Real Channel Logo + Real YouTube Comments on Watch ---
      let currentRealCommentOrder = 'relevance';
      async function loadRealWatchData(videoId, order = 'relevance') {
        if (!state.ytApiKey || !videoId) return;
        try {
          const vRes = await ytFetch('videos', { part: 'snippet,statistics,contentDetails', id: videoId });
          const it = vRes.items && vRes.items[0];
          if (it) {
            const vObj = state.videos.find(x => x.id === videoId);
            const chId = it.snippet.channelId;
            if (vObj) {
              vObj.channelId = chId;
              vObj.titleAr = it.snippet.title;
              vObj.channel = it.snippet.channelTitle;
              vObj.description = it.snippet.description || '';
            }
            const likeBadge = document.getElementById('likeCountBadge');
            if (likeBadge) likeBadge.textContent = fmtNum(it.statistics?.likeCount);

            const descWrap = document.getElementById('watchDescWrap');
            const descText = document.getElementById('watchDescText');
            const statsLine = document.getElementById('watchRealStatsLine');
            if (descWrap && descText) {
              descWrap.classList.remove('hidden');
              if (statsLine) statsLine.textContent = `${fmtNum(it.statistics?.viewCount)} مشاهدة • ${fmtNum(it.statistics?.likeCount)} إعجاب • ${(it.snippet.publishedAt || '').slice(0, 10)}`;
              descText.innerHTML = linkifyText(it.snippet.description || 'لا يوجد وصف لهذا الفيديو.');
            }

            // Real Channel Logo & Subscriber Count
            if (chId) {
              const chRes = await ytFetch('channels', { part: 'snippet,statistics', id: chId });
              const ch = chRes.items && chRes.items[0];
              if (ch) {
                const av = document.getElementById('watchChannelAvatar');
                const subEl = document.getElementById('watchChannelSub');
                const logoUrl = ch.snippet?.thumbnails?.default?.url || ch.snippet?.thumbnails?.medium?.url;
                if (av && logoUrl) {
                  av.innerHTML = `<img src="${escapeHtml(logoUrl)}" alt="" class="w-full h-full rounded-full object-cover" />`;
                }
                if (subEl) subEl.textContent = `${fmtNum(ch.statistics?.subscriberCount)} مشترك • اضغط لفتح القناة`;
                const trig = document.getElementById('watchChannelTrigger');
                if (trig) trig.dataset.channelId = chId;
              }
            }
          }
        } catch (_) {}

        // Real YouTube Comments
        const listEl = document.getElementById('commentsList');
        const countEl = document.getElementById('commentsCountBadge');
        if (!listEl) return;
        listEl.innerHTML = '<div class="text-xs t-muted text-center py-4">جاري جلب تعليقات YouTube الحقيقية...</div>';
        try {
          const cRes = await ytFetch('commentThreads', { part: 'snippet', videoId, maxResults: 25, order });
          const items = cRes.items || [];
          if (countEl) countEl.textContent = String(items.length);
          if (!items.length) {
            listEl.innerHTML = '<div class="text-xs t-muted text-center py-4">لا توجد تعليقات أو التعليقات مغلقة لهذا الفيديو.</div>';
            return;
          }
          window.__wmRealCommentsCache[videoId] = items;
          window.__wmCommentsExpanded = false;
          const renderRealYtItems = () => {
            const isAr = state.lang === 'ar';
            const shown = window.__wmCommentsExpanded ? items : items.slice(0, 1);
            listEl.innerHTML = shown.map(thread => {
              const s = thread.snippet.topLevelComment.snippet;
              const author = escapeHtml(s.authorDisplayName || 'مستخدم');
              const avatar = escapeHtml(s.authorProfileImageUrl || '');
              const text = linkifyText(s.textOriginal || '');
              const likes = fmtNum(s.likeCount || 0);
              const dt = formatRealCommentDate(s.publishedAt || '', isAr);
              return `
                <div class="glass-panel p-3.5 flex items-start gap-3">
                  <img src="${avatar}" alt="" class="w-8 h-8 rounded-full object-cover shrink-0 bg-[#162238]" onerror="this.style.display='none'" />
                  <div class="flex-1 min-w-0 space-y-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold t-primary truncate">${author}</span>
                      <span class="text-[10px] t-muted shrink-0 font-mono">${escapeHtml(dt)}</span>
                    </div>
                    <p class="text-xs t-secondary leading-relaxed break-words whitespace-pre-line">${text}</p>
                    <div class="text-[10px] text-[#C9A96E] pt-0.5 inline-flex items-center gap-1">${window.wmIcon('thumb','wm-ico-gold')} ${likes}</div>
                  </div>
                </div>`;
            }).join('');
            renderCollapsibleCommentsToggle(listEl, items.length, isAr, renderRealYtItems);
          };
          renderRealYtItems();
        } catch (err) {
          listEl.innerHTML = `<div class="text-xs t-muted text-center py-4">تعذّر جلب التعليقات (${escapeHtml(err.message)})</div>`;
        }
      }

      document.getElementById('toggleDescBtn')?.addEventListener('click', (e) => {
        const d = document.getElementById('watchDescText');
        if (!d) return;
        const expanded = !d.classList.toggle('line-clamp-3');
        e.target.textContent = expanded ? 'إخفاء الوصف' : 'عرض الوصف الكامل';
      });
      document.getElementById('sortCommentsTop')?.addEventListener('click', () => {
        currentRealCommentOrder = 'relevance';
        if (state.ytApiKey && state.currentVideoId) loadRealWatchData(state.currentVideoId, 'relevance');
      });
      document.getElementById('sortCommentsNew')?.addEventListener('click', () => {
        currentRealCommentOrder = 'time';
        if (state.ytApiKey && state.currentVideoId) loadRealWatchData(state.currentVideoId, 'time');
      });

      const _origPlayV3 = playVideo;
      playVideo = function(id, openWatch) {
        _origPlayV3(id, openWatch);
        if (state.ytApiKey) setTimeout(() => loadRealWatchData(id, currentRealCommentOrder), 150);
      };

      // --- FULL YOUTUBE CHANNEL PAGE ENGINE ---
      let activeChannelId = null;
      let activeChannelTab = 'videos';
      let activeChannelSort = 'date';

      async function openChannelPage(channelId, fallbackName = '') {
        if (!state.ytApiKey) {
          showToast('أضف YouTube API Key أولاً لفتح صفحة القناة الكاملة');
          document.getElementById('accountModal')?.classList.remove('hidden');
          return;
        }
        // Resolve channelId by name if missing
        let cid = channelId;
        if (!cid && fallbackName) {
          try {
            const sr = await ytFetch('search', { part: 'snippet', q: fallbackName, type: 'channel', maxResults: 1 });
            cid = sr.items?.[0]?.snippet?.channelId || sr.items?.[0]?.id?.channelId;
          } catch (_) {}
        }
        if (!cid) { showToast('تعذّر العثور على معرّف القناة'); return; }

        activeChannelId = cid;
        activeChannelTab = 'videos';
        activeChannelSort = 'date';

        // Switch visible section to #view-channel
        ['view-home','view-watch','view-subscriptions','view-library','view-search','view-shorts'].forEach(vid => {
          document.getElementById(vid)?.classList.add('hidden');
        });
        document.getElementById('view-channel')?.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        const grid = document.getElementById('channelContentGrid');
        if (grid) grid.innerHTML = '<div class="col-span-full text-center text-xs t-muted py-8">جاري تحميل بيانات القناة الحقيقية...</div>';

        try {
          const res = await ytFetch('channels', { part: 'snippet,statistics,brandingSettings', id: cid });
          const ch = res.items && res.items[0];
          if (!ch) throw new Error('القناة غير موجودة');

          const s = ch.snippet || {};
          const st = ch.statistics || {};
          const banner = ch.brandingSettings?.image?.bannerExternalUrl;
          const logo = s.thumbnails?.high?.url || s.thumbnails?.medium?.url || s.thumbnails?.default?.url;

          const bannerBox = document.getElementById('channelBannerBox');
          if (bannerBox) bannerBox.style.backgroundImage = banner ? `url('${banner}=w1280')` : 'linear-gradient(135deg, #162238, #2B3B55)';
          const logoImg = document.getElementById('channelLogoImg');
          const logoFb = document.getElementById('channelLogoFallback');
          if (logoImg && logoFb && logo) {
            logoImg.src = logo; logoImg.classList.remove('hidden'); logoFb.classList.add('hidden');
          }
          document.getElementById('channelTitleEl').textContent = s.title || fallbackName;
          document.getElementById('channelMetaLine').innerHTML = `
            <span>${escapeHtml(s.customUrl || '')}</span>
            <span>• ${fmtNum(st.subscriberCount)} مشترك</span>
            <span>• ${fmtNum(st.videoCount)} فيديو</span>`;

          const extLink = document.getElementById('channelExternalLink');
          const commLink = document.getElementById('channelCommunityLink');
          if (extLink) extLink.href = `https://www.youtube.com/channel/${cid}`;
          if (commLink) commLink.href = `https://www.youtube.com/channel/${cid}/community`;

          // About tab
          document.getElementById('channelAboutDesc').innerHTML = linkifyText(s.description || 'لا يوجد وصف للقناة.');
          document.getElementById('channelJoinedDate').textContent = (s.publishedAt || '—').slice(0, 10);
          document.getElementById('channelTotalViews').textContent = fmtNum(st.viewCount);
          document.getElementById('channelCountryEl').textContent = s.country || 'غير محدد';

          const links = (s.description || '').match(/https?:\/\/[^\s<]+/g) || [];
          const linksWrap = document.getElementById('channelAboutLinksWrap');
          const linksBox = document.getElementById('channelAboutLinks');
          if (linksWrap && linksBox) {
            if (links.length) {
              linksWrap.classList.remove('hidden');
              linksBox.innerHTML = [...new Set(links)].slice(0, 8).map(u => `<a href="${escapeHtml(u)}" target="_blank" rel="noopener" class="water-pill px-3 py-1 text-[11px] text-[#C9A96E] truncate max-w-[240px]">${escapeHtml(u.replace(/^https?:\/\//,''))}</a>`).join('');
            } else { linksWrap.classList.add('hidden'); }
          }

          // Subscribe button state
          const subBtn = document.getElementById('channelPageSubBtn');
          const syncChSub = () => {
            const isSub = state.subscribedChannels.includes(s.title);
            if (subBtn) subBtn.innerHTML = isSub ? `${window.wmIcon('check','wm-ico-check')} مشترك` : 'اشتراك';
          };
          syncChSub();
          if (subBtn) {
            subBtn.onclick = () => {
              toggleIdInList('subscribedChannels', s.title);
              syncChSub();
            };
          }

          await loadChannelTab('videos', 'date');
        } catch (err) {
          if (grid) grid.innerHTML = `<div class="col-span-full text-center text-xs t-muted py-8">تعذّر تحميل القناة: ${escapeHtml(err.message)}</div>`;
        }
      }

      async function loadChannelTab(tab = 'videos', sort = 'date') {
        activeChannelTab = tab;
        activeChannelSort = sort;
        document.querySelectorAll('#channelTabsBar button').forEach(b => b.classList.toggle('active', b.dataset.chtab === tab));
        document.querySelectorAll('#channelVideoSortBar button').forEach(b => b.classList.toggle('active', b.dataset.chsort === sort));
        document.getElementById('channelVideoSortBar')?.classList.toggle('hidden', tab !== 'videos');
        document.getElementById('channelAboutPanel')?.classList.toggle('hidden', tab !== 'about');
        const grid = document.getElementById('channelContentGrid');
        if (!grid) return;
        grid.classList.toggle('hidden', tab === 'about');
        if (tab === 'about' || !activeChannelId) return;

        grid.innerHTML = '<div class="col-span-full text-center text-xs t-muted py-8">جاري الجلب من YouTube...</div>';
        try {
          if (tab === 'playlists') {
            const res = await ytFetch('playlists', { part: 'snippet,contentDetails', channelId: activeChannelId, maxResults: 18 });
            const pls = res.items || [];
            if (!pls.length) { grid.innerHTML = '<div class="col-span-full text-center text-xs t-muted py-8">لا توجد قوائم تشغيل عامة لهذه القناة.</div>'; return; }
            grid.innerHTML = pls.map(p => {
              const thumb = p.snippet?.thumbnails?.high?.url || p.snippet?.thumbnails?.medium?.url || '';
              return `
                <div class="video-card glass-panel overflow-hidden cursor-pointer" data-open-pl="${escapeHtml(p.id)}">
                  <div class="relative aspect-video bg-black/40">
                    <img src="${escapeHtml(thumb)}" class="w-full h-full object-cover" alt="" />
                    <span class="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/75 text-[#FAF8F5]">${p.contentDetails?.itemCount || 0} فيديو</span>
                  </div>
                  <div class="p-3"><div class="text-xs font-bold t-primary line-clamp-2">${escapeHtml(p.snippet?.title)}</div></div>
                </div>`;
            }).join('');
            grid.querySelectorAll('[data-open-pl]').forEach(card => {
              card.addEventListener('click', async () => {
                const pid = card.dataset.openPl;
                try {
                  const pr = await ytFetch('playlistItems', { part: 'snippet', playlistId: pid, maxResults: 20 });
                  const vids = (pr.items || []).filter(i => i.snippet?.resourceId?.videoId).map(i => ({
                    id: i.snippet.resourceId.videoId,
                    titleAr: i.snippet.title, titleEn: i.snippet.title,
                    channel: i.snippet.channelTitle, channelId: activeChannelId,
                    channelShort: (i.snippet.channelTitle || 'YT').slice(0,2),
                    category: 'custom', duration: 'HD',
                    publishedAr: (i.snippet.publishedAt || '').slice(0,10), publishedEn: (i.snippet.publishedAt || '').slice(0,10)
                  }));
                  if (vids.length) {
                    vids.forEach(v => { if (!state.videos.some(x => x.id === v.id)) state.videos.unshift(v); });
                    state.queueIds = vids.map(v => v.id);
                    savePrefs();
                    playVideo(vids[0].id, true);
                    showToast(`تم تشغيل قائمة التشغيل (${vids.length} فيديو)`);
                  }
                } catch (err) { showToast('تعذّر فتح القائمة: ' + err.message); }
              });
            });
            return;
          }

          const params = { part: 'snippet', channelId: activeChannelId, type: 'video', maxResults: 24 };
          if (tab === 'shorts') { params.videoDuration = 'short'; params.order = 'date'; }
          else if (tab === 'live') { params.eventType = 'completed'; params.order = 'date'; }
          else { params.order = (sort === 'viewCount') ? 'viewCount' : 'date'; }

          const res = await ytFetch('search', params);
          let items = (res.items || []).filter(i => i.id?.videoId);
          if (tab === 'videos' && sort === 'oldest') {
            items = [...items].sort((a, b) => (a.snippet.publishedAt || '').localeCompare(b.snippet.publishedAt || ''));
          }
          if (!items.length) {
            grid.innerHTML = '<div class="col-span-full text-center text-xs t-muted py-8">لا توجد مقاطع في هذا القسم حالياً.</div>';
            return;
          }
          grid.innerHTML = items.map(it => {
            const vid = it.id.videoId;
            const thumb = it.snippet?.thumbnails?.high?.url || it.snippet?.thumbnails?.medium?.url || '';
            return `
              <div class="video-card glass-panel overflow-hidden cursor-pointer" data-ch-vid="${escapeHtml(vid)}">
                <div class="relative aspect-video bg-black/40">
                  <img src="${escapeHtml(thumb)}" class="w-full h-full object-cover" alt="" />
                </div>
                <div class="p-3 space-y-1">
                  <div class="text-xs font-bold t-primary line-clamp-2">${escapeHtml(it.snippet.title)}</div>
                  <div class="text-[10px] t-muted">${(it.snippet.publishedAt || '').slice(0, 10)}</div>
                </div>
              </div>`;
          }).join('');
          grid.querySelectorAll('[data-ch-vid]').forEach(card => {
            card.addEventListener('click', () => {
              const vid = card.dataset.chVid;
              const match = items.find(i => i.id.videoId === vid);
              if (match && !state.videos.some(x => x.id === vid)) {
                state.videos.unshift({
                  id: vid, titleAr: match.snippet.title, titleEn: match.snippet.title,
                  channel: match.snippet.channelTitle, channelId: activeChannelId,
                  channelShort: (match.snippet.channelTitle || 'YT').slice(0, 2),
                  category: 'custom', duration: 'HD',
                  publishedAr: (match.snippet.publishedAt || '').slice(0, 10),
                  publishedEn: (match.snippet.publishedAt || '').slice(0, 10)
                });
                savePrefs();
              }
              playVideo(vid, true);
            });
          });
        } catch (err) {
          grid.innerHTML = `<div class="col-span-full text-center text-xs t-muted py-8">خطأ: ${escapeHtml(err.message)}</div>`;
        }
      }

      document.getElementById('watchChannelTrigger')?.addEventListener('click', () => {
        const trig = document.getElementById('watchChannelTrigger');
        const v = state.videos.find(x => x.id === state.currentVideoId);
        openChannelPage(trig?.dataset.channelId || v?.channelId || '', v?.channel || '');
      });
      document.getElementById('channelBackBtn')?.addEventListener('click', () => {
        document.getElementById('view-channel')?.classList.add('hidden');
        if (state.currentVideoId) document.getElementById('view-watch')?.classList.remove('hidden');
        else setView('home');
      });
      document.querySelectorAll('#channelTabsBar button').forEach(b => {
        b.addEventListener('click', () => loadChannelTab(b.dataset.chtab, activeChannelSort));
      });
      document.querySelectorAll('#channelVideoSortBar button').forEach(b => {
        b.addEventListener('click', () => loadChannelTab('videos', b.dataset.chsort));
      });

      window.addEventListener('wameed:open-channel', (e) => openChannelPage(e.detail?.cid || '', e.detail?.cname || ''));
      window.addEventListener('wameed:refresh-feed', () => hydrateRealYouTube(true));
            updateConnectionUI();
      // Auto-hydrate real YouTube immediately on boot if API key is already saved!
      if (state.ytApiKey && !state.realYouTubeActive) {
        hydrateRealYouTube(false);
      }
    }


    function initWameedFlagshipV4() {
      // --- A. Zero-Shorts Strict Blocker + Separated Shorts Shelf ---
      const applyShortsBlockerUI = () => {
        const blocked = Boolean(state.blockShorts);
        document.documentElement.classList.toggle('wm-shorts-blocked', blocked);
        const lbl = document.getElementById('quickShortsLabel');
        if (lbl) lbl.textContent = blocked ? 'الشورتس: متوقف نهائياً' : 'الشورتس: مفعل';
        if (blocked && !document.getElementById('view-shorts')?.classList.contains('hidden')) {
          setView('home');
        }
        renderHomeShortsStrip();
      };

      const renderHomeShortsStrip = () => {
        const strip = document.getElementById('homeShortsStrip');
        if (!strip || state.blockShorts) return;
        const list = (typeof SHORTS_FEED !== 'undefined' && Array.isArray(SHORTS_FEED)) ? SHORTS_FEED : [];
        strip.innerHTML = list.map((s, idx) => `
          <button type="button" data-open-short-idx="${idx}" class="shrink-0 w-32 sm:w-36 rounded-2xl overflow-hidden glass-panel text-right group border border-[var(--glass-border)] hover:border-[#B8965A]/50 transition-all">
            <div class="relative aspect-[9/14] bg-black/50">
              <img src="https://i.ytimg.com/vi/${escapeHtml(s.id)}/hqdefault.jpg" alt="" class="w-full h-full object-cover" loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div class="absolute bottom-2 right-2 left-2 text-[11px] font-bold text-[#FAF8F5] line-clamp-2 leading-tight">${escapeHtml(s.titleAr || s.titleEn)}</div>
            </div>
          </button>`).join('');
        strip.querySelectorAll('[data-open-short-idx]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (state.blockShorts) return;
            state.shortsIndex = Number(btn.dataset.openShortIdx || 0);
            document.getElementById('openShortsBtn')?.click();
          });
        });
      };

      const toggleZeroShorts = (forceVal) => {
        state.blockShorts = (typeof forceVal === 'boolean') ? forceVal : !state.blockShorts;
        savePrefs();
        applyShortsBlockerUI();
        showToast(state.blockShorts ? 'تم إيقاف الشورتس نهائياً من كامل التطبيق' : 'تم تفعيل قسم الشورتس المفصول');
      };

      document.getElementById('quickToggleShortsBtn')?.addEventListener('click', () => toggleZeroShorts());
      document.getElementById('blockShortsFromShelfBtn')?.addEventListener('click', () => toggleZeroShorts(true));
      document.getElementById('openShortsFromShelfBtn')?.addEventListener('click', () => {
        if (!state.blockShorts) document.getElementById('openShortsBtn')?.click();
      });
      applyShortsBlockerUI();

      // --- B. Clickable Channel Logos on ALL Video Cards -> Open Full Channel Page ---
      document.addEventListener('click', (e) => {
        const chBtn = e.target.closest('[data-open-ch-id]');
        if (!chBtn) return;
        e.stopPropagation();
        e.preventDefault();
        const cid = chBtn.dataset.openChId || '';
        const cname = chBtn.dataset.openChName || '';
        const trig = document.getElementById('watchChannelTrigger');
        if (trig && cid) trig.dataset.channelId = cid;
        window.dispatchEvent(new CustomEvent('wameed:open-channel', { detail: { cid, cname } }));
      });

      // --- C. Refresh Real YouTube Videos Button ---
      document.getElementById('refreshRealFeedBtn')?.addEventListener('click', () => {
        if (!state.ytApiKey) {
          showToast('أضف مفتاح YouTube API أولاً لتحديث الفيديوهات الحقيقية');
          document.getElementById('accountModal')?.classList.remove('hidden');
          return;
        }
        window.dispatchEvent(new CustomEvent('wameed:refresh-feed'));
      });

      // --- D. Supercharged Local-AI Command Hub ---
      const cmdModal = document.getElementById('commandPaletteModal');
      const cmdInput = document.getElementById('cmdSearchInput');
      const cmdList = document.getElementById('cmdResultsList');

      const runLocalAiCommand = (raw) => {
        const q = (raw || '').trim();
        const low = q.toLowerCase();
        if (!q) return false;
        if (low.includes('وقف الشورت') || low.includes('أوقف الشورت') || low.includes('اخفي الشورت') || low.includes('حظر الشورت')) {
          toggleZeroShorts(true); return true;
        }
        if (low.includes('فعل الشورت') || low.includes('فعّل الشورت') || low.includes('شغل الشورت')) {
          toggleZeroShorts(false); return true;
        }
        if (low.includes('ليلي') || low.includes('داكن') || low.includes('دارك')) {
          state.theme = 'dark'; savePrefs(); renderThemeAndLang(); showToast('تم التبديل للوضع الداكن'); return true;
        }
        if (low.includes('فاتح') || low.includes('نهاري') || low.includes('لايت')) {
          state.theme = 'light'; savePrefs(); renderThemeAndLang(); showToast('تم التبديل للوضع الفاتح'); return true;
        }
        if (low.includes('سينمائي') || low.includes('hdr') || low.includes('كلاسيكي') || low.includes('درامي')) {
          const map = { 'سينمائي': 'cinema', 'hdr': 'hdr', 'كلاسيكي': 'bw', 'درامي': 'moody' };
          for (const [k, v] of Object.entries(map)) {
            if (low.includes(k)) { state.videoFilter = v; savePrefs(); showToast('تم تفعيل فلتر المشاهدة: ' + k); return true; }
          }
        }
        if (low.includes('تحديث') || low.includes('حدث')) {
          window.dispatchEvent(new CustomEvent('wameed:refresh-feed')); return true;
        }
        if (low.includes('درس') || low.includes('تعلم') || low.includes('مذاكرة') || low.includes('كيمياء') || low.includes('فيزياء') || low.includes('رياضيات')) {
          const topic = q.replace(/^(درس|تعلم|أبي درس|ابي درس|اشرح لي)\s*/i, '').trim();
          openStudyStudio(topic || q);
          return true;
        }
        return false;
      };

      const renderSuperCmd = (q = '') => {
        if (!cmdList) return;
        const term = q.trim().toLowerCase();
        const actions = [
          { icon: 'grad', label: 'المستشار التعليمي الذكي (دروس بأي لغة)', hint: 'تعلم', run: () => openStudyStudio(q.trim()) },
          { icon: 'refresh', label: 'تحديث الفيديوهات من YouTube الحقيقي', hint: 'تحديث', run: () => window.dispatchEvent(new CustomEvent('wameed:refresh-feed')) },
          { icon: 'ban', label: state.blockShorts ? 'تفعيل قسم الشورتس' : 'إيقاف الشورتس نهائياً (صفر شورتس)', hint: 'شورتس', run: () => toggleZeroShorts() },
          { icon: 'link', label: 'تشغيل رابط YouTube مباشر (بدون مفتاح)', hint: 'رابط', run: () => document.getElementById('openUrlModalBtn')?.click() },
          { icon: 'sliders', label: 'فتح لوحة التحكم السريع (الشفافية والصوت)', hint: 'تحكم', run: () => document.getElementById('openControlCenterBtn')?.click() },
          { icon: 'contrast', label: 'تبديل المظهر (داكن / فاتح)', hint: 'مظهر', run: () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; savePrefs(); renderThemeAndLang(); } },
          { icon: 'users', label: 'إدارة الحسابات المتعددة ومفتاح YouTube', hint: 'حسابات', run: () => document.getElementById('accountModal')?.classList.remove('hidden') },
          { icon: 'settings', label: 'فتح الإعدادات الكاملة', hint: 'إعدادات', run: () => document.getElementById('openSettingsWindowBtn')?.click() },
          { icon: 'save', label: 'تنزيل نسخة احتياطية كاملة (JSON)', hint: 'نسخ', run: () => document.getElementById('exportBackupBtn')?.click() }
        ];

        const rows = [];
        if (term) {
          rows.push(`<button type="button" class="wm-cmd-item border-[#B8965A]/50" data-ai-yt-search="1"><span class="inline-flex items-center gap-1.5">${window.wmIcon('search','wm-ico-gold')} بحث مباشر في YouTube الحقيقي عن: «${escapeHtml(q)}»</span><span class="text-[10px] text-[#C9A96E]">YouTube</span></button>`);
          rows.push(`<button type="button" class="wm-cmd-item border-[#B8965A]/40" data-ai-study-go="1"><span class="inline-flex items-center gap-1.5">${window.wmIcon('grad','wm-ico-gold')} افرز أفضل الدروس التعليمية عن: «${escapeHtml(q)}»</span><span class="text-[10px] text-[#C9A96E]">تعلم ذكي</span></button>`);
        }
        const matchedActs = actions.filter(a => !term || a.label.toLowerCase().includes(term) || a.hint.includes(term));
        matchedActs.forEach((a, i) => rows.push(`<button type="button" class="wm-cmd-item" data-scmd-act="${i}"><span class="inline-flex items-center gap-1.5">${window.wmIcon(a.icon || 'zap', 'wm-ico-gold')} ${escapeHtml(a.label)}</span><span class="text-[10px] text-[#C9A96E]">${a.hint}</span></button>`));

        const matchedVids = (state.videos || []).filter(v => term && ((v.titleAr || '').toLowerCase().includes(term) || (v.channel || '').toLowerCase().includes(term))).slice(0, 6);
        matchedVids.forEach(v => rows.push(`<button type="button" class="wm-cmd-item" data-scmd-vid="${escapeHtml(v.id)}"><span class="truncate inline-flex items-center gap-1.5">${window.wmIcon('play','wm-ico-gold')} ${escapeHtml(v.titleAr || v.titleEn)}</span><span class="text-[10px] t-muted shrink-0">${escapeHtml(v.channel)}</span></button>`));

        cmdList.innerHTML = rows.join('');
        cmdList.querySelector('[data-ai-yt-search]')?.addEventListener('click', () => {
          cmdModal?.classList.add('hidden');
          setView('search');
          const sInp = document.getElementById('searchInput');
          if (sInp) { sInp.value = q; sInp.dispatchEvent(new Event('input', { bubbles: true })); }
          document.getElementById('searchForm')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        });
        cmdList.querySelector('[data-ai-study-go]')?.addEventListener('click', () => {
          cmdModal?.classList.add('hidden');
          openStudyStudio(q);
        });
        cmdList.querySelectorAll('[data-scmd-act]').forEach(el => {
          el.addEventListener('click', () => {
            cmdModal?.classList.add('hidden');
            matchedActs[Number(el.dataset.scmdAct)]?.run();
          });
        });
        cmdList.querySelectorAll('[data-scmd-vid]').forEach(el => {
          el.addEventListener('click', () => {
            cmdModal?.classList.add('hidden');
            playVideo(el.dataset.scmdVid, true);
          });
        });
      };

      const openSuperHub = () => {
        if (!cmdModal) return;
        cmdModal.classList.remove('hidden');
        if (cmdInput) { cmdInput.value = ''; cmdInput.focus(); }
        renderSuperCmd('');
      };
      document.getElementById('openSmartAiHubBtn')?.addEventListener('click', openSuperHub);
      cmdInput?.addEventListener('input', () => renderSuperCmd(cmdInput.value));
      cmdInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && cmdInput.value.trim()) {
          e.preventDefault();
          const handled = runLocalAiCommand(cmdInput.value);
          cmdModal?.classList.add('hidden');
          if (!handled) {
            setView('search');
            const sInp = document.getElementById('searchInput');
            if (sInp) sInp.value = cmdInput.value.trim();
            document.getElementById('searchForm')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          }
        }
      });

      // --- E. Multi-Account Google/YouTube Manager ---
      if (!Array.isArray(state.realGoogleAccounts)) state.realGoogleAccounts = [];
      const renderMultiGoogleAccounts = () => {
        const wrap = document.getElementById('multiGoogleAccountsWrap');
        const list = document.getElementById('multiGoogleAccountsList');
        if (!wrap || !list) return;
        if (!state.realGoogleAccounts.length) { wrap.classList.add('hidden'); return; }
        wrap.classList.remove('hidden');
        list.innerHTML = state.realGoogleAccounts.map((acc, idx) => `
          <div class="glass-panel p-2.5 flex items-center justify-between gap-2 ${state.activeRealAccId === acc.id ? 'border border-[#C9A96E]' : ''}">
            <button type="button" data-switch-gacc="${idx}" class="flex items-center gap-2.5 flex-1 text-right min-w-0">
              ${acc.logo ? `<img src="${escapeHtml(acc.logo)}" class="w-8 h-8 rounded-full object-cover shrink-0" alt="" />` : `<div class="w-8 h-8 rounded-full bg-[#162238] flex items-center justify-center text-xs font-bold text-[#C9A96E]">${escapeHtml((acc.name || 'G').charAt(0))}</div>`}
              <div class="min-w-0">
                <div class="text-xs font-bold t-primary truncate">${escapeHtml(acc.name)}</div>
                <div class="text-[10px] t-muted">${acc.subsCount || 0} اشتراك • ${state.activeRealAccId === acc.id ? 'نشط الآن' : 'اضغط للتبديل'}</div>
              </div>
            </button>
            <button type="button" data-del-gacc="${idx}" class="water-pill px-2 py-1 text-[10px] t-muted" title="إزالة">حذف</button>
          </div>`).join('');
        list.querySelectorAll('[data-switch-gacc]').forEach(btn => {
          btn.addEventListener('click', () => {
            const acc = state.realGoogleAccounts[Number(btn.dataset.switchGacc)];
            if (!acc) return;
            state.activeRealAccId = acc.id;
            state.googleProfile = { id: acc.id, name: acc.name, logo: acc.logo };
            if (acc.subs?.length) state.subscribedChannels = [...acc.subs];
            savePrefs();
            renderAll(false);
            renderMultiGoogleAccounts();
            showToast('تم التبديل إلى حساب: ' + acc.name);
          });
        });
        list.querySelectorAll('[data-del-gacc]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.realGoogleAccounts.splice(Number(btn.dataset.delGacc), 1);
            savePrefs();
            renderMultiGoogleAccounts();
          });
        });
      };
      renderMultiGoogleAccounts();

      // --- F. Smart Local Learning & Study Studio ---
      const studyModal = document.getElementById('studyStudioModal');
      const studyTopicInp = document.getElementById('studyTopicInput');
      const studyResults = document.getElementById('studyResultsList');
      const studyBanner = document.getElementById('studyPlanBanner');

      const openStudyStudio = (prefillTopic = '') => {
        if (!studyModal) return;
        studyModal.classList.remove('hidden');
        if (studyTopicInp && prefillTopic) studyTopicInp.value = prefillTopic;
        if (window.lucide) lucide.createIcons();
      };
      document.getElementById('openStudyStudioBtn')?.addEventListener('click', () => openStudyStudio(''));
      document.getElementById('closeStudyStudioBtn')?.addEventListener('click', () => studyModal?.classList.add('hidden'));
      studyModal?.addEventListener('click', (e) => { if (e.target === studyModal) studyModal.classList.add('hidden'); });
      document.querySelectorAll('#studyQuickTopics button').forEach(b => {
        b.addEventListener('click', () => { if (studyTopicInp) studyTopicInp.value = b.dataset.topic; });
      });

      const LANG_KEYWORDS = {
        ar: { explained: 'شرح مبسط درس', academic: 'محاضرة جامعية شرح', problems: 'حل مسائل تمارين', review: 'ملخص مراجعة شاملة' },
        en: { explained: 'explained tutorial lesson', academic: 'full lecture university course', problems: 'practice problems solved examples', review: 'complete revision summary' },
        fr: { explained: 'cours expliqué facilement', academic: 'cours universitaire complet', problems: 'exercices corrigés', review: 'résumé révision' },
        ja: { explained: 'わかりやすく解説 授業', academic: '大学 講義', problems: '演習 問題 解説', review: 'まとめ 復習' },
        es: { explained: 'explicado clase tutorial', academic: 'curso universitario completo', problems: 'ejercicios resueltos', review: 'resumen repaso' },
        de: { explained: 'einfach erklärt Unterricht', academic: 'Vorlesung Kurs', problems: 'Übungsaufgaben Lösung', review: 'Zusammenfassung' },
        tr: { explained: 'konu anlatımı ders', academic: 'üniversite ders', problems: 'soru çözümü', review: 'genel tekrar özet' },
        ko: { explained: '쉽게 설명 강의', academic: '대학 강의', problems: '문제 풀이', review: '요약 정리' }
      };

      document.getElementById('runSmartStudyBtn')?.addEventListener('click', async () => {
        const topic = (studyTopicInp?.value || '').trim();
        if (!topic) { showToast('اكتب اسم الدرس أو المادة أولاً'); return; }
        const key = (state.ytApiKey || localStorage.getItem('wameed_yt_api_key') || '').trim();
        if (!key) {
          showToast('أضف YouTube API Key أولاً لتشغيل فرز الدروس الحقيقي');
          studyModal?.classList.add('hidden');
          document.getElementById('accountModal')?.classList.remove('hidden');
          return;
        }
        const lang = document.getElementById('studyLangSelect')?.value || 'ar';
        const dur = document.getElementById('studyDurationSelect')?.value || 'medium';
        const style = document.getElementById('studyStyleSelect')?.value || 'explained';
        const sched = document.getElementById('studyScheduleSelect')?.value || 'مساءً';

        const kw = (LANG_KEYWORDS[lang] || LANG_KEYWORDS.en)[style] || 'tutorial';
        const fullQuery = `${topic} ${kw}`;

        if (studyBanner) {
          studyBanner.classList.remove('hidden');
          studyBanner.textContent = `خطة المذاكرة المحلية: «${topic}» • وقتك المفضل: ${sched} — جاري تحليل وفرز أقوى الشروحات...`;
        }
        if (studyResults) studyResults.innerHTML = '<div class="text-center text-xs t-muted py-6">الذكاء المحلي يحلل نسب الإعجاب وجودة الشرح...</div>';

        try {
          const sParams = new URLSearchParams({
            part: 'snippet', q: fullQuery, type: 'video', maxResults: '15',
            relevanceLanguage: lang, videoEmbeddable: 'true', key
          });
          if (dur !== 'any') sParams.set('videoDuration', dur);

          const sr = await fetch(`https://www.googleapis.com/youtube/v3/search?${sParams.toString()}`);
          const sData = await sr.json();
          if (!sr.ok || sData.error) throw new Error(sData.error?.message || 'Search failed');

          const ids = (sData.items || []).map(i => i.id?.videoId).filter(Boolean);
          if (!ids.length) {
            if (studyResults) studyResults.innerHTML = '<div class="text-center text-xs t-muted py-6">لم يتم العثور على دروس مطابقة، جرّب تغيير المدة أو صياغة الدرس.</div>';
            return;
          }

          const vParams = new URLSearchParams({ part: 'snippet,statistics,contentDetails', id: ids.join(','), key });
          const vr = await fetch(`https://www.googleapis.com/youtube/v3/videos?${vParams.toString()}`);
          const vData = await vr.json();

          const scored = (vData.items || []).map(it => {
            const views = Number(it.statistics?.viewCount || 1);
            const likes = Number(it.statistics?.likeCount || 0);
            const likeRatio = Math.min(1, (likes / Math.max(100, views)) * 18);
            const popScore = Math.min(1, Math.log10(Math.max(10, views)) / 6.5);
            const titleMatch = (it.snippet.title || '').toLowerCase().includes(topic.toLowerCase()) ? 0.18 : 0.06;
            const qualityPct = Math.min(99, Math.max(62, Math.round((likeRatio * 0.48 + popScore * 0.34 + titleMatch) * 100)));
            return { it, views, likes, qualityPct };
          }).sort((a, b) => b.qualityPct - a.qualityPct);

          if (studyBanner) {
            studyBanner.textContent = `تم فرز ${scored.length} شرح حقيقي لـ «${topic}» حسب جودة الشرح والتفاعل • وقتك المفضل: ${sched}`;
          }
          if (studyResults) {
            studyResults.innerHTML = scored.slice(0, 10).map((row, idx) => {
              const it = row.it;
              const thumb = it.snippet?.thumbnails?.medium?.url || '';
              return `
                <div class="glass-panel p-3 flex items-center gap-3 cursor-pointer hover:border-[#C9A96E]/55 transition-all" data-study-play="${escapeHtml(it.id)}">
                  <img src="${escapeHtml(thumb)}" class="w-28 sm:w-32 aspect-video rounded-xl object-cover shrink-0 bg-black/40" alt="" />
                  <div class="flex-1 min-w-0 space-y-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      ${idx === 0 ? '<span class="wm-study-badge px-2 py-0.5 rounded-full text-[10px] inline-flex items-center gap-1">' + window.wmIcon("star","wm-ico-gold") + ' أفضل شرح</span>' : ''}
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#B8965A]/20 text-[#C9A96E]">جودة ${row.qualityPct}%</span>
                    </div>
                    <div class="text-xs font-bold t-primary line-clamp-2">${escapeHtml(it.snippet.title)}</div>
                    <div class="text-[10px] t-muted truncate">${escapeHtml(it.snippet.channelTitle)} • ${row.likes.toLocaleString()} إعجاب</div>
                  </div>
                </div>`;
            }).join('');

            studyResults.querySelectorAll('[data-study-play]').forEach(card => {
              card.addEventListener('click', () => {
                const vid = card.dataset.studyPlay;
                const found = scored.find(s => s.it.id === vid)?.it;
                if (found && !state.videos.some(x => x.id === vid)) {
                  state.videos.unshift({
                    id: vid, titleAr: found.snippet.title, titleEn: found.snippet.title,
                    channel: found.snippet.channelTitle, channelId: found.snippet.channelId,
                    channelShort: (found.snippet.channelTitle || 'ED').slice(0, 2),
                    category: 'science', duration: 'درس',
                    publishedAr: 'المستشار التعليمي الذكي', publishedEn: 'Smart Study Studio'
                  });
                  savePrefs();
                }
                studyModal?.classList.add('hidden');
                playVideo(vid, true);
              });
            });
          }
        } catch (err) {
          if (studyResults) studyResults.innerHTML = `<div class="text-center text-xs t-muted py-6">تعذّر الفرز: ${escapeHtml(err.message)}</div>`;
        }
      });
    }


    function initWameedEngineeringV5() {
      // --- 1. Native Iframe Touch Mode Toggle (WAM-002) ---
      const stage = document.getElementById('playerStage');
      const nativeBtn = document.getElementById('hudNativeTouchBtn');
      const exitBanner = document.getElementById('nativeTouchExitBanner');
      const setNativeTouch = (enabled) => {
        if (!stage) return;
        stage.classList.toggle('native-iframe-mode', enabled);
        exitBanner?.classList.toggle('hidden', !enabled);
        if (nativeBtn) nativeBtn.classList.toggle('active', enabled);
        showToast(enabled ? 'تم تفعيل اللمس المباشر لمشغل YouTube (الترجمة/الجودة)' : 'تمت العودة لإيماءات وَمِيض المخصصة');
      };
      nativeBtn?.addEventListener('click', (e) => { e.stopPropagation(); setNativeTouch(!stage?.classList.contains('native-iframe-mode')); });
      exitBanner?.addEventListener('click', (e) => { e.stopPropagation(); setNativeTouch(false); });

      // --- 2. Playback Position Auto-Save & Restore (Video Experience) ---
      if (!state.playbackPositions || typeof state.playbackPositions !== 'object') state.playbackPositions = {};
      setInterval(() => {
        try {
          if (state.currentVideoId && typeof ytPlayer !== 'undefined' && ytPlayer?.getPlayerState && ytPlayer.getPlayerState() === 1) {
            const cur = Math.floor(ytPlayer.getCurrentTime() || 0);
            const dur = Math.floor(ytPlayer.getDuration() || 0);
            if (cur > 5 && (!dur || cur < dur - 8)) {
              state.playbackPositions[state.currentVideoId] = cur;
              savePrefs();
            }
          }
        } catch (_) {}
      }, 5000);

      const _origPlayV5 = playVideo;
      playVideo = function(id, openWatch) {
        _origPlayV5(id, openWatch);
        const savedSec = Number(state.playbackPositions?.[id] || 0);
        if (savedSec > 8) {
          setTimeout(() => {
            try {
              if (typeof ytPlayer !== 'undefined' && ytPlayer?.seekTo) {
                ytPlayer.seekTo(savedSec, true);
                showToast('تم استكمال المشاهدة من ' + Math.floor(savedSec/60) + ':' + String(savedSec%60).padStart(2,'0'));
              }
            } catch (_) {}
          }, 1200);
        }
      };

      // --- 3. Strict Zero-Shorts Filter inside Home Feed (WAM-008) ---
      const _origHomeV5 = renderHomeFeed;
      renderHomeFeed = function() {
        _origHomeV5();
        if (state.blockShorts) {
          const grid = document.getElementById('videoGrid');
          if (grid) {
            grid.querySelectorAll('article[data-play-id]').forEach(card => {
              const vid = card.getAttribute('data-play-id');
              const vObj = state.videos.find(x => x.id === vid);
              const isShort = vObj && (
                String(vObj.duration || '').toLowerCase() === 'short' ||
                /#shorts?\b/i.test((vObj.titleAr || '') + ' ' + (vObj.titleEn || ''))
              );
              if (isShort) card.remove();
            });
          }
        }
      };

      // --- 4. WAMEED Intelligence V2: Honest Hardware / WebGPU Inspection + Multi-Step Gulf/Arabic NLU ---
      const hwBadge = document.getElementById('aiHardwareBadge');
      const aiLog = document.getElementById('aiConversationLog');
      (async () => {
        if (!hwBadge) return;
        const hasGpu = Boolean(navigator.gpu);
        const mem = navigator.deviceMemory ? `${navigator.deviceMemory}GB RAM` : '';
        const cores = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} نوى` : '';
        if (hasGpu) {
          try {
            const adapter = await navigator.gpu.requestAdapter();
            hwBadge.textContent = adapter
              ? `WebGPU متاح (${[mem, cores].filter(Boolean).join(' • ')}) — النماذج المحلية الاختيارية جاهزة عند الطلب`
              : `WebGPU غير مفعّل — يعمل بالمحرك المحلي الفوري`;
          } catch (_) {
            hwBadge.textContent = `محرك محلي فوري (${[mem, cores].filter(Boolean).join(' • ')})`;
          }
        } else {
          hwBadge.textContent = `بدون WebGPU — يعمل بالمحرك المحلي الفوري (0MB)`;
        }
      })();

      const appendAiLog = (userTxt, replyTxt) => {
        if (!aiLog) return;
        aiLog.classList.remove('hidden');
        const row = document.createElement('div');
        row.className = 'wm-ai-chat-bubble space-y-0.5';
        row.innerHTML = `<div class="text-[#C9A96E] font-bold">أنت: ${escapeHtml(userTxt)}</div><div class="t-primary">وميض: ${escapeHtml(replyTxt)}</div>`;
        aiLog.appendChild(row);
        aiLog.scrollTop = aiLog.scrollHeight;
      };

      const cmdInput = document.getElementById('cmdSearchInput');
      const cmdModal = document.getElementById('commandPaletteModal');
      const executeSmartMultiStep = (raw) => {
        const parts = raw.split(/\s+(?:و|ثم|بعدين|then)\s+|[,،+]/i).map(s => s.trim()).filter(Boolean);
        const executed = [];
        for (const step of parts) {
          const low = step.toLowerCase();
          if (/(قفل|وقف|أوقف|طف|اخفي|حظر).*(شورت)/.test(low)) {
            state.blockShorts = true; savePrefs(); document.documentElement.classList.add('wm-shorts-blocked');
            executed.push('إيقاف الشورتس نهائياً');
          } else if (/(فعل|فعّل|افتح|شغل).*(شورت)/.test(low)) {
            state.blockShorts = false; savePrefs(); document.documentElement.classList.remove('wm-shorts-blocked');
            executed.push('تفعيل قسم الشورتس');
          } else if (/(ليلي|داكن|دارك|dark)/.test(low)) {
            state.theme = 'dark'; savePrefs(); renderThemeAndLang(); executed.push('الوضع الداكن');
          } else if (/(فاتح|نهاري|لايت|light)/.test(low)) {
            state.theme = 'light'; savePrefs(); renderThemeAndLang(); executed.push('الوضع الفاتح');
          } else if (/(كتم|طف الصوت|mute)/.test(low)) {
            applyVolume(0); executed.push('كتم الصوت');
          } else if (/(علي الصوت|ارفع الصوت|vol up)/.test(low)) {
            applyVolume(Math.min(100, (state.volume || 70) + 20)); executed.push('رفع الصوت');
          } else if (/(وطي الصوت|خفض الصوت|vol down)/.test(low)) {
            applyVolume(Math.max(10, (state.volume || 70) - 20)); executed.push('خفض الصوت');
          } else if (/(بطاقات|فلاش|مراجعة متباعدة)/.test(low)) {
            document.getElementById('studyStudioModal')?.classList.remove('hidden');
            openStudyTab('flashcards'); executed.push('فتح البطاقات المتباعدة');
          } else if (/(اختبار|كويز|quiz)/.test(low)) {
            document.getElementById('studyStudioModal')?.classList.remove('hidden');
            openStudyTab('quiz'); executed.push('فتح الاختبار التفاعلي');
          } else if (/(ملخص|لخص|ترجمة|نص)/.test(low)) {
            document.getElementById('studyStudioModal')?.classList.remove('hidden');
            openStudyTab('transcript'); executed.push('فتح ملخص النصوص');
          } else if (/(ذاكر|أذاكر|اذاكر|درس|تعلم|كيمياء|فيزياء|رياضيات)/.test(low)) {
            const topic = step.replace(/^(ابغى|أبغى|ابي|أبي|اذاكر|أذاكر|ذاكر|درس|تعلم)\s+/ig, '').trim();
            document.getElementById('studyStudioModal')?.classList.remove('hidden');
            openStudyTab('lessons');
            const inp = document.getElementById('studyTopicInput');
            if (inp && topic) inp.value = topic;
            executed.push('فتح المستشار التعليمي لـ ' + (topic || 'الدروس'));
          } else if (/(تحديث|حدث)/.test(low)) {
            window.dispatchEvent(new CustomEvent('wameed:refresh-feed')); executed.push('تحديث الفيديوهات');
          } else if (/(لمس مباشر|native)/.test(low)) {
            setNativeTouch(true); executed.push('تفعيل اللمس المباشر');
          }
        }
        return executed;
      };

      // Intercept Enter on cmdInput with multi-step dialect NLU first
      cmdInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && cmdInput.value.trim()) {
          const text = cmdInput.value.trim();
          const done = executeSmartMultiStep(text);
          if (done.length) {
            e.preventDefault();
            e.stopImmediatePropagation();
            appendAiLog(text, 'تم تنفيذ: ' + done.join(' ← '));
            showToast('تم تنفيذ: ' + done.join(' + '));
            cmdInput.value = '';
          }
        }
      }, true);

      // --- 5. Advanced Study Studio (Tabs, Honest Transcript Summarizer, SM-2 Flashcards, Quiz & Weak Topics) ---
      if (!state.studyData || typeof state.studyData !== 'object') {
        state.studyData = { flashcards: [], quizStats: { total: 0, correct: 0 }, weakTopics: [], savedNotes: [] };
      }
      if (!Array.isArray(state.studyData.flashcards)) state.studyData.flashcards = [];
      if (!state.studyData.quizStats) state.studyData.quizStats = { total: 0, correct: 0 };
      if (!Array.isArray(state.studyData.weakTopics)) state.studyData.weakTopics = [];

      function openStudyTab(tab) {
        document.querySelectorAll('#studyStudioTabs button').forEach(b => b.classList.toggle('active', b.dataset.studytab === tab));
        ['lessons', 'transcript', 'flashcards', 'quiz'].forEach(t => {
          document.getElementById('studyPane-' + t)?.classList.toggle('hidden', t !== tab);
        });
        if (tab === 'flashcards') renderFlashcardReview();
        if (tab === 'quiz') renderQuizStats();
      }
      document.querySelectorAll('#studyStudioTabs button').forEach(b => {
        b.addEventListener('click', () => openStudyTab(b.dataset.studytab));
      });

      // Honest Transcript / SRT / VTT Local Extractive Summarizer
      const cleanTranscriptText = (raw) => raw
        .replace(/WEBVTT[\s\S]*?\n\n/i, '')
        .replace(/^\d+\s*$/gm, '')
        .replace(/\d{2}:\d{2}:\d{2}[.,]\d{3}\s*-->\s*\d{2}:\d{2}:\d{2}[.,]\d{3}.*$/gm, '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim();

      document.getElementById('transcriptFileInput')?.addEventListener('change', async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const txt = await f.text();
        const inp = document.getElementById('transcriptTextInput');
        if (inp) inp.value = cleanTranscriptText(txt);
        showToast('تم تحميل وتنظيف ملف النص بنجاح');
        e.target.value = '';
      });

      const extractKeySentences = (rawText) => {
        const cleaned = cleanTranscriptText(rawText);
        const sentences = cleaned.split(/(?<=[.!؟\n])\s+/).map(s => s.trim()).filter(s => s.length > 22);
        if (!sentences.length) return [];
        const freq = {};
        cleaned.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 3).forEach(w => { freq[w] = (freq[w] || 0) + 1; });
        return sentences.map((s, idx) => {
          const words = s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 3);
          const score = words.reduce((a, w) => a + (freq[w] || 0), 0) / Math.max(1, words.length);
          return { s, idx, score };
        }).sort((a, b) => b.score - a.score).slice(0, 6).sort((a, b) => a.idx - b.idx).map(x => x.s);
      };

      document.getElementById('summarizeTranscriptBtn')?.addEventListener('click', () => {
        const raw = document.getElementById('transcriptTextInput')?.value || '';
        const out = document.getElementById('transcriptSummaryOut');
        if (!raw.trim()) { showToast('الصق النص أو ارفع ملف ترجمة أولاً'); return; }
        const points = extractKeySentences(raw);
        if (!points.length) { showToast('النص قصير جداً للاستخلاص'); return; }
        if (out) {
          out.classList.remove('hidden');
          out.innerHTML = `<div class="font-bold text-[#C9A96E] mb-1">أهم النقاط المستخلصة محلياً (${points.length}):</div>` +
            points.map((p, i) => `<div><strong>${i+1}.</strong> ${escapeHtml(p)}</div>`).join('');
        }
      });

      document.getElementById('transcriptToCardsBtn')?.addEventListener('click', () => {
        const raw = document.getElementById('transcriptTextInput')?.value || '';
        const topic = (document.getElementById('transcriptTopicInput')?.value || 'ملخص درس').trim();
        const points = extractKeySentences(raw);
        if (!points.length) { showToast('الصق النص أولاً لتوليد البطاقات'); return; }
        points.slice(0, 5).forEach((p, i) => {
          state.studyData.flashcards.unshift({
            id: 'fc_' + Date.now() + '_' + i,
            topic, front: `نقطة رئيسية #${i+1} في (${topic}) — ما المعلومة الأساسية؟`,
            back: p, interval: 1, ease: 2.5, reps: 0, dueAt: Date.now()
          });
        });
        savePrefs();
        showToast(`تم إنشاء ${Math.min(5, points.length)} بطاقات مراجعة من النص`);
        openStudyTab('flashcards');
      });

      // SM-2 Spaced Repetition Flashcards
      let fcIndex = 0, fcFlipped = false;
      function renderFlashcardReview() {
        const area = document.getElementById('fcReviewArea');
        if (!area) return;
        const cards = state.studyData.flashcards || [];
        if (!cards.length) {
          area.innerHTML = '<div class="text-center text-xs t-muted py-6">لا توجد بطاقات بعد — أضف بطاقتك الأولى بالأعلى أو ولّدها من ملخص النص.</div>';
          return;
        }
        if (fcIndex >= cards.length) fcIndex = 0;
        const c = cards[fcIndex];
        area.innerHTML = `
          <div class="flex items-center justify-between text-[11px] t-muted">
            <span>بطاقة ${fcIndex + 1} من ${cards.length} • ${escapeHtml(c.topic || 'عام')}</span>
            <span>التكرار القادم: ${c.interval || 1} يوم</span>
          </div>
          <div id="activeFlashcardBox" class="wm-flashcard">
            <div class="text-[10px] text-[#C9A96E] mb-2">${fcFlipped ? 'الإجابة (اضغط للقلب)' : 'السؤال (اضغط لإظهار الإجابة)'}</div>
            <div class="text-sm font-bold t-primary leading-relaxed">${escapeHtml(fcFlipped ? c.back : c.front)}</div>
            ${c.videoId ? `<div class="text-[10px] text-[#C9A96E] mt-2">مرتبطة بفيديو عند ${Math.floor((c.sec||0)/60)}:${String((c.sec||0)%60).padStart(2,'0')}</div>` : ''}
          </div>
          <div class="grid grid-cols-3 gap-2">
            <button type="button" data-sm2="1" class="water-pill py-2 text-xs font-bold text-red-300">صعب (راجعها قريباً)</button>
            <button type="button" data-sm2="3" class="water-pill py-2 text-xs font-bold text-[#C9A96E]">جيد</button>
            <button type="button" data-sm2="5" class="water-pill py-2 text-xs font-bold text-emerald-300 inline-flex items-center justify-center gap-1">${window.wmIcon('check','wm-ico-check')} سهل</button>
          </div>`;
        document.getElementById('activeFlashcardBox')?.addEventListener('click', () => { fcFlipped = !fcFlipped; renderFlashcardReview(); });
        area.querySelectorAll('[data-sm2]').forEach(btn => {
          btn.addEventListener('click', () => {
            const q = Number(btn.dataset.sm2);
            if (q < 3) {
              c.reps = 0; c.interval = 1;
              if (c.topic && !state.studyData.weakTopics.includes(c.topic)) state.studyData.weakTopics.push(c.topic);
            } else {
              c.reps = (c.reps || 0) + 1;
              c.interval = c.reps === 1 ? 1 : (c.reps === 2 ? 6 : Math.round((c.interval || 6) * (c.ease || 2.5)));
              c.ease = Math.max(1.3, (c.ease || 2.5) + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
            }
            c.dueAt = Date.now() + c.interval * 86400000;
            fcIndex = (fcIndex + 1) % cards.length;
            fcFlipped = false;
            savePrefs();
            renderFlashcardReview();
            renderQuizStats();
          });
        });
      }

      document.getElementById('addFlashcardBtn')?.addEventListener('click', () => {
        const topic = (document.getElementById('fcTopicInput')?.value || 'عام').trim();
        const front = (document.getElementById('fcFrontInput')?.value || '').trim();
        const back = (document.getElementById('fcBackInput')?.value || '').trim();
        if (!front || !back) { showToast('اكتب السؤال والإجابة أولاً'); return; }
        let sec = 0;
        try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.getCurrentTime) sec = Math.floor(ytPlayer.getCurrentTime()); } catch (_) {}
        state.studyData.flashcards.unshift({
          id: 'fc_' + Date.now(), topic, front, back,
          videoId: state.currentVideoId || '', sec, interval: 1, ease: 2.5, reps: 0, dueAt: Date.now()
        });
        document.getElementById('fcFrontInput').value = '';
        document.getElementById('fcBackInput').value = '';
        fcIndex = 0; fcFlipped = false;
        savePrefs();
        renderFlashcardReview();
        renderQuizStats();
        showToast('تمت إضافة بطاقة المراجعة بنجاح');
      });

      // Interactive Quiz & Weak Topics
      function renderQuizStats() {
        const cards = state.studyData.flashcards || [];
        const qs = state.studyData.quizStats || { total: 0, correct: 0 };
        const weak = state.studyData.weakTopics || [];
        const acc = qs.total ? Math.round((qs.correct / qs.total) * 100) : 0;
        const cEl = document.getElementById('qStatCards');
        const aEl = document.getElementById('qStatAcc');
        const wEl = document.getElementById('qStatWeak');
        if (cEl) cEl.textContent = String(cards.length);
        if (aEl) aEl.textContent = acc + '%';
        if (wEl) wEl.textContent = String(weak.length);
        const wWrap = document.getElementById('weakTopicsWrap');
        const wList = document.getElementById('weakTopicsList');
        if (wWrap && wList) {
          wWrap.classList.toggle('hidden', !weak.length);
          wList.innerHTML = weak.map(t => `<span class="wm-bookmark-pill">${escapeHtml(t)}</span>`).join('');
        }
      }

      document.getElementById('startQuizBtn')?.addEventListener('click', () => {
        const cards = state.studyData.flashcards || [];
        const area = document.getElementById('quizActiveArea');
        if (!area) return;
        if (cards.length < 2) {
          area.innerHTML = '<div class="text-center text-xs t-muted py-4">أضف بطاقتين على الأقل في تبويب «البطاقات» لإنشاء اختبار تفاعلي.</div>';
          return;
        }
        const target = cards[Math.floor(Math.random() * cards.length)];
        const distractors = cards.filter(x => x.id !== target.id).sort(() => 0.5 - Math.random()).slice(0, 3);
        const options = [target, ...distractors].sort(() => 0.5 - Math.random());
        area.innerHTML = `
          <div class="glass-panel p-4 space-y-3">
            <div class="text-[10px] text-[#C9A96E]">اختبار في: ${escapeHtml(target.topic || 'عام')}</div>
            <div class="text-sm font-bold t-primary">${escapeHtml(target.front)}</div>
            <div class="space-y-2">
              ${options.map(o => `<button type="button" data-qans="${escapeHtml(o.id)}" class="wm-cmd-item text-xs">${escapeHtml(o.back)}</button>`).join('')}
            </div>
          </div>`;
        area.querySelectorAll('[data-qans]').forEach(btn => {
          btn.addEventListener('click', () => {
            const ok = btn.dataset.qans === target.id;
            state.studyData.quizStats.total++;
            if (ok) {
              state.studyData.quizStats.correct++;
              showToast('إجابة صحيحة! أحسنت');
            } else {
              if (target.topic && !state.studyData.weakTopics.includes(target.topic)) state.studyData.weakTopics.push(target.topic);
              showToast('إجابة غير صحيحة — أُضيف الموضوع لقائمة المراجعة');
            }
            savePrefs();
            renderQuizStats();
            document.getElementById('startQuizBtn')?.click();
          });
        });
      });

      renderQuizStats();
    }


    function initWameedYouTubeParityV6() {
      if (!state.hiddenVideoIds) state.hiddenVideoIds = [];
      if (!state.blockedChannels) state.blockedChannels = [];
      if (!state.subBellPrefs) state.subBellPrefs = {};

      // --- 1. Free-Floating Draggable Corner-Snap PiP Mini-Player (Matches 74744.mp4) ---
      const miniDock = document.getElementById('miniPlayerDock');
      if (miniDock) {
        let pipDrag = false, offX = 0, offY = 0;
        miniDock.addEventListener('pointerdown', (e) => {
          if (e.target.closest('button')) return;
          pipDrag = true;
          const r = miniDock.getBoundingClientRect();
          offX = e.clientX - r.left;
          offY = e.clientY - r.top;
          miniDock.classList.add('dragging-pip');
          miniDock.style.right = 'auto';
          miniDock.style.bottom = 'auto';
          miniDock.style.left = r.left + 'px';
          miniDock.style.top = r.top + 'px';
          try { miniDock.setPointerCapture(e.pointerId); } catch (_) {}
        });
        miniDock.addEventListener('pointermove', (e) => {
          if (!pipDrag) return;
          const maxX = window.innerWidth - miniDock.offsetWidth - 10;
          const maxY = window.innerHeight - miniDock.offsetHeight - 10;
          const nx = Math.max(10, Math.min(maxX, e.clientX - offX));
          const ny = Math.max(10, Math.min(maxY, e.clientY - offY));
          miniDock.style.left = nx + 'px';
          miniDock.style.top = ny + 'px';
        });
        const snapPipToCorner = (pid) => {
          if (!pipDrag) return;
          pipDrag = false;
          miniDock.classList.remove('dragging-pip');
          try { if (pid !== undefined && miniDock.hasPointerCapture(pid)) miniDock.releasePointerCapture(pid); } catch (_) {}
          const r = miniDock.getBoundingClientRect();
          const snapLeft = (r.left + r.width / 2) < window.innerWidth / 2 ? 12 : (window.innerWidth - r.width - 12);
          const snapTop = (r.top + r.height / 2) < window.innerHeight / 2 ? 76 : (window.innerHeight - r.height - 96);
          miniDock.style.left = Math.max(10, snapLeft) + 'px';
          miniDock.style.top = Math.max(68, snapTop) + 'px';
        };
        miniDock.addEventListener('pointerup', (e) => snapPipToCorner(e.pointerId));
        miniDock.addEventListener('pointercancel', (e) => snapPipToCorner(e.pointerId));
      }

      // --- 2. 3-Dot Video Action Sheet + Feed Quick Copy Link & Comments ---
      const menuSheet = document.getElementById('videoMenuSheet');
      const menuTitle = document.getElementById('videoMenuTitle');
      let activeMenuVideoId = null;

      const openVideoMenu = (vid) => {
        const v = state.videos.find(x => x.id === vid);
        if (!v || !menuSheet) return;
        activeMenuVideoId = vid;
        if (menuTitle) menuTitle.textContent = v.titleAr || v.titleEn || vid;
        menuSheet.classList.remove('hidden');
        if (window.lucide) lucide.createIcons();
      };
      document.getElementById('closeVideoMenuBtn')?.addEventListener('click', () => menuSheet?.classList.add('hidden'));
      menuSheet?.addEventListener('click', (e) => { if (e.target === menuSheet) menuSheet.classList.add('hidden'); });

      menuSheet?.querySelectorAll('[data-vact]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const act = btn.dataset.vact;
          const v = state.videos.find(x => x.id === activeMenuVideoId);
          menuSheet.classList.add('hidden');
          if (!v) return;
          if (act === 'playNext') {
            state.queueIds = [v.id, ...state.queueIds.filter(x => x !== v.id)];
            savePrefs(); showToast('سيتم تشغيله كفيديو تالٍ في القائمة');
          } else if (act === 'addQueue') {
            if (!state.queueIds.includes(v.id)) state.queueIds.push(v.id);
            savePrefs(); showToast('تمت الإضافة إلى قائمة المحتوى التالي');
          } else if (act === 'watchLater') {
            if (!state.savedIds.includes(v.id)) state.savedIds.unshift(v.id);
            savePrefs(); renderAll(false); showToast('تم الحفظ في «المشاهدة لاحقاً»');
          } else if (act === 'copyLink' || act === 'share') {
            const url = `https://youtu.be/${v.id}`;
            if (act === 'share' && navigator.share) {
              try { await navigator.share({ title: v.titleAr || v.titleEn, url }); return; } catch (_) {}
            }
            try { await navigator.clipboard.writeText(url); showToast('تم نسخ الرابط: ' + url); } catch (_) { showToast(url); }
          } else if (act === 'openChannel') {
            window.dispatchEvent(new CustomEvent('wameed:open-channel', { detail: { cid: v.channelId || '', cname: v.channel || '' } }));
          } else if (act === 'notInterested') {
            state.hiddenVideoIds.push(v.id);
            state.videos = state.videos.filter(x => x.id !== v.id);
            savePrefs(); renderAll(false); showToast('تم إخفاء هذا الفيديو');
          } else if (act === 'blockChannel') {
            if (v.channel) state.blockedChannels.push(v.channel);
            state.videos = state.videos.filter(x => x.channel !== v.channel);
            savePrefs(); renderAll(false); showToast('لن يتم اقتراح قناة: ' + v.channel);
          }
        });
      });

      // --- 3. Slide-Up Real Comments Sheet with Nested Replies & Commenter Profile Card ---
      const commentsSheet = document.getElementById('feedCommentsSheet');
      const sheetList = document.getElementById('sheetCommentsList');
      const sheetCount = document.getElementById('sheetCommentsCount');
      const sheetTitle = document.getElementById('sheetCommentsVidTitle');
      const ccModal = document.getElementById('commenterCardModal');
      let activeCommenterChId = '', activeCommenterName = '';

      const openCommenterCard = (name, avatar, chId) => {
        if (!ccModal) return;
        activeCommenterChId = chId || '';
        activeCommenterName = name || '';
        const img = document.getElementById('ccAvatarImg');
        if (img) img.src = avatar || '';
        document.getElementById('ccNameEl').textContent = name || 'مستخدم';
        ccModal.classList.remove('hidden');
      };
      document.getElementById('ccCloseBtn')?.addEventListener('click', () => ccModal?.classList.add('hidden'));
      ccModal?.addEventListener('click', (e) => { if (e.target === ccModal) ccModal.classList.add('hidden'); });
      document.getElementById('ccOpenChannelBtn')?.addEventListener('click', () => {
        ccModal?.classList.add('hidden');
        commentsSheet?.classList.add('hidden');
        window.dispatchEvent(new CustomEvent('wameed:open-channel', { detail: { cid: activeCommenterChId, cname: activeCommenterName } }));
      });

      const openFeedComments = async (vid) => {
        const v = state.videos.find(x => x.id === vid);
        if (!commentsSheet || !sheetList) return;
        if (sheetTitle) sheetTitle.textContent = v ? (v.titleAr || v.titleEn) : vid;
        commentsSheet.classList.remove('hidden');
        const key = (state.ytApiKey || localStorage.getItem('wameed_yt_api_key') || '').trim();
        if (!key) {
          if (sheetCount) sheetCount.textContent = '';
          sheetList.innerHTML = '<div class="text-center text-xs t-muted py-6">أضف YouTube API Key في نافذة الحساب لجلب تعليقات وردود YouTube الحقيقية هنا.</div>';
          return;
        }
        sheetList.innerHTML = '<div class="text-center text-xs t-muted py-6">جاري جلب التعليقات والردود الحقيقية من YouTube...</div>';
        try {
          const r = await fetch(`https://www.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&videoId=${encodeURIComponent(vid)}&maxResults=25&order=relevance&key=${encodeURIComponent(key)}`);
          const d = await r.json();
          const items = d.items || [];
          if (sheetCount) sheetCount.textContent = `(${items.length})`;
          if (!items.length) {
            sheetList.innerHTML = '<div class="text-center text-xs t-muted py-6">لا توجد تعليقات أو التعليقات مغلقة.</div>';
            return;
          }
          sheetList.innerHTML = items.map((th, idx) => {
            const s = th.snippet.topLevelComment.snippet;
            const repCount = th.snippet.totalReplyCount || 0;
            const reps = (th.replies?.comments || []).map(rc => {
              const rs = rc.snippet;
              return `<div class="mt-2 mr-6 p-2.5 rounded-xl bg-white/5 text-[11px] space-y-0.5"><div class="font-bold t-primary">${escapeHtml(rs.authorDisplayName)}</div><div class="t-secondary">${escapeHtml(rs.textOriginal)}</div></div>`;
            }).join('');
            return `
              <div class="glass-panel p-3 space-y-1.5">
                <div class="flex items-start gap-2.5">
                  <button type="button" data-cc-name="${escapeHtml(s.authorDisplayName)}" data-cc-av="${escapeHtml(s.authorProfileImageUrl || '')}" data-cc-cid="${escapeHtml(s.authorChannelId?.value || '')}" class="shrink-0">
                    <img src="${escapeHtml(s.authorProfileImageUrl || '')}" class="w-8 h-8 rounded-full object-cover bg-[#162238]" alt="" />
                  </button>
                  <div class="flex-1 min-w-0 space-y-1">
                    <div class="flex items-center justify-between gap-2">
                      <button type="button" data-cc-name="${escapeHtml(s.authorDisplayName)}" data-cc-av="${escapeHtml(s.authorProfileImageUrl || '')}" data-cc-cid="${escapeHtml(s.authorChannelId?.value || '')}" class="text-xs font-bold t-primary truncate hover:text-[#C9A96E]">${escapeHtml(s.authorDisplayName)}</button>
                      <span class="text-[10px] t-muted">${(s.publishedAt || '').slice(0,10)}</span>
                    </div>
                    <p class="text-xs t-secondary leading-relaxed whitespace-pre-line break-words">${escapeHtml(s.textOriginal || '')}</p>
                    <div class="flex items-center gap-3 pt-0.5 text-[10px] text-[#C9A96E]">
                      <span class="inline-flex items-center gap-1">${window.wmIcon('thumb','wm-ico-gold')} ${s.likeCount || 0}</span>
                      ${repCount > 0 ? `<button type="button" data-toggle-rep="rep_${idx}" class="font-bold hover:underline">${repCount} رد ▾</button>` : ''}
                    </div>
                  </div>
                </div>
                ${repCount > 0 ? `<div id="rep_${idx}" class="hidden">${reps || '<div class="text-[10px] t-muted mr-8">الردود متوفرة على YouTube</div>'}</div>` : ''}
              </div>`;
          }).join('');
          sheetList.querySelectorAll('[data-cc-name]').forEach(b => {
            b.addEventListener('click', () => openCommenterCard(b.dataset.ccName, b.dataset.ccAv, b.dataset.ccCid));
          });
          sheetList.querySelectorAll('[data-toggle-rep]').forEach(b => {
            b.addEventListener('click', () => document.getElementById(b.dataset.toggleRep)?.classList.toggle('hidden'));
          });
        } catch (err) {
          sheetList.innerHTML = `<div class="text-center text-xs t-muted py-6">تعذّر جلب التعليقات: ${escapeHtml(err.message)}</div>`;
        }
      };
      document.getElementById('closeFeedCommentsBtn')?.addEventListener('click', () => commentsSheet?.classList.add('hidden'));
      commentsSheet?.addEventListener('click', (e) => { if (e.target === commentsSheet) commentsSheet.classList.add('hidden'); });

      // Global click delegation for Feed Card Quick Buttons (Comments, Copy Link, 3-Dot Menu)
      document.addEventListener('click', async (e) => {
        const mBtn = e.target.closest('[data-card-menu]');
        if (mBtn) { e.stopPropagation(); e.preventDefault(); openVideoMenu(mBtn.dataset.cardMenu); return; }
        const cBtn = e.target.closest('[data-card-comments]');
        if (cBtn) { e.stopPropagation(); e.preventDefault(); openFeedComments(cBtn.dataset.cardComments); return; }
        const lBtn = e.target.closest('[data-card-copy]');
        if (lBtn) {
          e.stopPropagation(); e.preventDefault();
          const url = `https://youtu.be/${lBtn.dataset.cardCopy}`;
          try { await navigator.clipboard.writeText(url); showToast('تم نسخ الرابط: ' + url); } catch (_) { showToast(url); }
        }
      });

      // --- 4. Subscriptions Horizontal Strip + All Subscriptions Modal + Bell Sheet ---
      const renderSubsAvatarsStrip = () => {
        const strip = document.getElementById('subsAvatarsStrip');
        if (!strip) return;
        const subs = state.subscribedChannels || [];
        if (!subs.length) {
          strip.innerHTML = '<span class="text-xs t-muted">لا توجد اشتراكات بعد</span>';
          return;
        }
        strip.innerHTML = subs.map(ch => {
          const match = (state.videos || []).find(v => v.channel === ch && v.channelLogo);
          return `
            <button type="button" data-open-ch-id="${escapeHtml(match?.channelId || '')}" data-open-ch-name="${escapeHtml(ch)}" class="shrink-0 flex flex-col items-center gap-1 w-16 group">
              <div class="w-12 h-12 rounded-full overflow-hidden border-2 border-[#B8965A]/45 bg-[#162238] flex items-center justify-center">
                ${match?.channelLogo ? `<img src="${escapeHtml(match.channelLogo)}" class="w-full h-full object-cover" alt="" />` : `<span class="text-xs font-bold text-[#C9A96E]">${escapeHtml(ch.slice(0,2))}</span>`}
              </div>
              <span class="text-[10px] t-secondary truncate w-full text-center">${escapeHtml(ch)}</span>
            </button>`;
        }).join('');
      };
      renderSubsAvatarsStrip();

      const allSubsModal = document.getElementById('allSubsModal');
      const allSubsBody = document.getElementById('allSubsListBody');
      const subBellSheet = document.getElementById('subBellSheet');
      let activeBellChannel = '';

      const renderAllSubsList = () => {
        if (!allSubsBody) return;
        const sort = document.getElementById('allSubsSortSel')?.value || 'recent';
        let subs = [...(state.subscribedChannels || [])];
        if (sort === 'az') subs.sort((a, b) => a.localeCompare(b, 'ar'));
        if (!subs.length) {
          allSubsBody.innerHTML = '<div class="text-center text-xs t-muted py-6">لا توجد قنوات مشترك فيها حالياً.</div>';
          return;
        }
        allSubsBody.innerHTML = subs.map(ch => {
          const match = (state.videos || []).find(v => v.channel === ch);
          const pref = state.subBellPrefs[ch] || 'personalized';
          const bellLabel = pref === 'all' ? 'الكل' : (pref === 'none' ? 'صامت' : 'مخصّصة');
          return `
            <div class="glass-panel p-2.5 flex items-center justify-between gap-2.5">
              <button type="button" data-open-ch-id="${escapeHtml(match?.channelId || '')}" data-open-ch-name="${escapeHtml(ch)}" class="flex items-center gap-2.5 flex-1 min-w-0 text-right">
                <div class="w-9 h-9 rounded-full overflow-hidden bg-[#162238] border border-[#B8965A]/40 shrink-0 flex items-center justify-center">
                  ${match?.channelLogo ? `<img src="${escapeHtml(match.channelLogo)}" class="w-full h-full object-cover" alt="" />` : `<span class="text-xs font-bold text-[#C9A96E]">${escapeHtml(ch.slice(0,2))}</span>`}
                </div>
                <span class="text-xs font-bold t-primary truncate">${escapeHtml(ch)}</span>
              </button>
              <button type="button" data-open-bell="${escapeHtml(ch)}" class="water-pill px-2.5 py-1 text-[10px] font-bold shrink-0">${bellLabel}</button>
            </div>`;
        }).join('');
        allSubsBody.querySelectorAll('[data-open-bell]').forEach(b => {
          b.addEventListener('click', () => {
            activeBellChannel = b.dataset.openBell;
            document.getElementById('subBellTitle').textContent = 'إشعارات: ' + activeBellChannel;
            subBellSheet?.classList.remove('hidden');
            if (window.lucide) lucide.createIcons();
          });
        });
      };

      document.getElementById('openAllSubsModalBtn')?.addEventListener('click', () => { renderAllSubsList(); allSubsModal?.classList.remove('hidden'); });
      document.getElementById('closeAllSubsBtn')?.addEventListener('click', () => allSubsModal?.classList.add('hidden'));
      document.getElementById('allSubsSortSel')?.addEventListener('change', renderAllSubsList);
      document.getElementById('closeSubBellBtn')?.addEventListener('click', () => subBellSheet?.classList.add('hidden'));
      subBellSheet?.querySelectorAll('[data-bell]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.bell;
          subBellSheet.classList.add('hidden');
          if (!activeBellChannel) return;
          if (mode === 'unsub') {
            state.subscribedChannels = state.subscribedChannels.filter(c => c !== activeBellChannel);
            showToast('تم إلغاء الاشتراك من ' + activeBellChannel);
          } else {
            state.subBellPrefs[activeBellChannel] = mode;
            showToast('تم تحديث إشعارات ' + activeBellChannel);
          }
          savePrefs(); renderSubsAvatarsStrip(); renderAllSubsList();
        });
      });

      // --- 5. Full Searchable Watch History Modal (Matches 74743.mp4 04:09) ---
      const histModal = document.getElementById('fullHistoryModal');
      const histBody = document.getElementById('fullHistoryBody');
      const histSearch = document.getElementById('historySearchInput');
      let histFilter = 'all';

      const renderFullHistory = () => {
        if (!histBody) return;
        const q = (histSearch?.value || '').trim().toLowerCase();
        const items = (state.historyIds || []).map(id => state.videos.find(v => v.id === id)).filter(Boolean).filter(v => {
          if (q && !(v.titleAr || '').toLowerCase().includes(q) && !(v.channel || '').toLowerCase().includes(q)) return false;
          if (histFilter === 'shorts') return String(v.duration || '').toLowerCase() === 'short';
          if (histFilter === 'lessons') return v.category === 'science';
          if (histFilter === 'videos') return String(v.duration || '').toLowerCase() !== 'short';
          return true;
        });
        if (!items.length) {
          histBody.innerHTML = '<div class="text-center text-xs t-muted py-6">لا توجد مقاطع مطابقة في سجل المشاهدة.</div>';
          return;
        }
        histBody.innerHTML = items.map(v => `
          <div class="glass-panel p-2.5 flex items-center gap-3 cursor-pointer hover:border-[#C9A96E]/50" data-hist-play="${escapeHtml(v.id)}">
            <img src="https://i.ytimg.com/vi/${escapeHtml(v.id)}/mqdefault.jpg" class="w-28 aspect-video rounded-xl object-cover shrink-0 bg-black/40" alt="" />
            <div class="flex-1 min-w-0 space-y-0.5">
              <div class="text-xs font-bold t-primary line-clamp-2">${escapeHtml(v.titleAr || v.titleEn)}</div>
              <div class="text-[10px] t-muted truncate">${escapeHtml(v.channel)}</div>
            </div>
          </div>`).join('');
        histBody.querySelectorAll('[data-hist-play]').forEach(el => {
          el.addEventListener('click', () => { histModal?.classList.add('hidden'); playVideo(el.dataset.histPlay, true); });
        });
      };
      document.getElementById('openFullHistoryBtn')?.addEventListener('click', () => { renderFullHistory(); histModal?.classList.remove('hidden'); });
      document.getElementById('closeFullHistoryBtn')?.addEventListener('click', () => histModal?.classList.add('hidden'));
      histSearch?.addEventListener('input', renderFullHistory);
      document.querySelectorAll('#historyFilterChips button').forEach(b => {
        b.addEventListener('click', () => {
          histFilter = b.dataset.hfilter;
          document.querySelectorAll('#historyFilterChips button').forEach(x => x.classList.toggle('active', x === b));
          renderFullHistory();
        });
      });

      // --- 6. Related / Up-Next Videos Panel in Watch View ---
      let activeRelFilter = 'all';
      const renderRelatedVideos = () => {
        const list = document.getElementById('watchRelatedList');
        if (!list) return;
        const cur = state.videos.find(x => x.id === state.currentVideoId);
        let pool = (state.videos || []).filter(x => x.id !== state.currentVideoId);
        if (activeRelFilter === 'channel' && cur) pool = pool.filter(x => x.channel === cur.channel);
        else if (activeRelFilter === 'similar' && cur) pool = pool.filter(x => x.category === cur.category);
        list.innerHTML = pool.slice(0, 8).map(v => `
          <div class="glass-panel p-2.5 flex items-center gap-3 cursor-pointer hover:border-[#C9A96E]/45" data-rel-play="${escapeHtml(v.id)}">
            <img src="https://i.ytimg.com/vi/${escapeHtml(v.id)}/mqdefault.jpg" class="w-28 aspect-video rounded-xl object-cover shrink-0 bg-black/40" alt="" />
            <div class="flex-1 min-w-0 space-y-0.5">
              <div class="text-xs font-bold t-primary line-clamp-2">${escapeHtml(v.titleAr || v.titleEn)}</div>
              <div class="text-[10px] t-muted truncate">${escapeHtml(v.channel)} • ${escapeHtml(v.duration || 'HD')}</div>
            </div>
          </div>`).join('') || '<div class="text-xs t-muted text-center py-3">لا توجد مقاطع مقترحة في هذا التصنيف حالياً</div>';
        list.querySelectorAll('[data-rel-play]').forEach(el => {
          el.addEventListener('click', () => playVideo(el.dataset.relPlay, true));
        });
      };
      document.querySelectorAll('#relatedFilterChips button').forEach(b => {
        b.addEventListener('click', () => {
          activeRelFilter = b.dataset.relfilter;
          document.querySelectorAll('#relatedFilterChips button').forEach(x => x.classList.toggle('active', x === b));
          renderRelatedVideos();
        });
      });

      const _origPlayV6 = playVideo;
      playVideo = function(id, openWatch) {
        _origPlayV6(id, openWatch);
        setTimeout(() => { renderRelatedVideos(); renderSubsAvatarsStrip(); }, 120);
      };

      // --- 7. YouTube-Style Sleep Timer Sheet (10m..60m + End of Video) ---
      const sleepSheet = document.getElementById('sleepTimerSheet');
      let v6SleepTimer = null;
      document.getElementById('sheetSleepBtn')?.addEventListener('click', (e) => {
        e.stopImmediatePropagation();
        sleepSheet?.classList.remove('hidden');
      }, true);
      document.getElementById('closeSleepSheetBtn')?.addEventListener('click', () => sleepSheet?.classList.add('hidden'));
      sleepSheet?.querySelectorAll('[data-sleepmin]').forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.sleepmin;
          if (v6SleepTimer) { clearTimeout(v6SleepTimer); v6SleepTimer = null; }
          sleepSheet.classList.add('hidden');
          const lbl = document.getElementById('sheetSleepLabel');
          if (val === '0') {
            if (lbl) lbl.textContent = 'مؤقت النوم';
            showToast('تم إيقاف مؤقت النوم');
          } else if (val === 'end') {
            state.sleepAtEndOfVideo = true;
            if (lbl) lbl.textContent = 'نهاية الفيديو';
            showToast('سيتوقف التشغيل تلقائياً عند نهاية هذا الفيديو');
          } else {
            const mins = Number(val);
            if (lbl) lbl.textContent = mins + ' د';
            v6SleepTimer = setTimeout(() => {
              try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.pauseVideo) ytPlayer.pauseVideo(); } catch (_) {}
              showToast('انتهى مؤقت النوم — تم إيقاف التشغيل مؤقتاً');
            }, mins * 60000);
            showToast(`تم ضبط مؤقت إيقاف التشغيل على ${mins} دقيقة`);
          }
        });
      });
    }


    function initWameedYouTubeMatchV7() {
      // Ensure V7 YouTube General Settings preferences exist
      if (typeof state.rotateShorts === 'undefined') state.rotateShorts = true;
      if (typeof state.feedAutoplay === 'undefined') state.feedAutoplay = true;
      if (typeof state.restrictedMode === 'undefined') state.restrictedMode = false;
      if (typeof state.statsForNerds === 'undefined') state.statsForNerds = false;
      if (!state.regionCode) state.regionCode = 'SA';
      if (!state.preferredQuality) state.preferredQuality = 'auto';

      // --- 1. YouTube Top Category Bar (الصفحة الرئيسية | موسيقى | مباشر | بودكاست | تعليم | ألعاب | تقنية) ---
      const CAT_QUERY_MAP = {
        music: { q: 'موسيقى خليجية وعربية 2025 2026', type: 'video' },
        live: { q: 'بث مباشر أخبار رياضة ألعاب', type: 'video', eventType: 'live' },
        podcast: { q: 'بودكاست عربي فنجان ثمانية بدون ورق', type: 'video', videoDuration: 'long' },
        education: { q: 'شرح علمي وثائقي دروس تعليمية', type: 'video', videoDuration: 'medium' },
        gaming: { q: 'ألعاب فيديو قيمبلاي عربي', type: 'video' },
        tech: { q: 'مراجعة تقنية هواتف ذكاء اصطناعي', type: 'video' }
      };

      document.querySelectorAll('#ytTopCategoryBar button[data-ytcat]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const cat = btn.dataset.ytcat;
          document.querySelectorAll('#ytTopCategoryBar button').forEach(b => b.classList.toggle('active', b === btn));
          if (cat === 'all') {
            window.dispatchEvent(new CustomEvent('wameed:refresh-feed'));
            return;
          }
          const key = (state.ytApiKey || localStorage.getItem('wameed_yt_api_key') || '').trim();
          if (!key) {
            showToast('أضف YouTube API Key لجلب محتوى «' + btn.textContent.trim() + '» الحقيقي');
            return;
          }
          const cfg = CAT_QUERY_MAP[cat];
          if (!cfg) return;
          showToast('جاري جلب قسم: ' + btn.textContent.trim() + '...');
          try {
            const qs = new URLSearchParams({
              part: 'snippet', q: cfg.q, type: 'video', maxResults: '18',
              regionCode: state.regionCode || 'SA', relevanceLanguage: 'ar', key
            });
            if (cfg.eventType) qs.set('eventType', cfg.eventType);
            if (cfg.videoDuration) qs.set('videoDuration', cfg.videoDuration);
            const r = await fetch(`https://www.googleapis.com/youtube/v3/search?${qs.toString()}`);
            const d = await r.json();
            if (!r.ok || d.error) throw new Error(d.error?.message || 'API error');
            const items = (d.items || []).filter(i => i.id?.videoId).map(i => ({
              id: i.id.videoId,
              titleAr: i.snippet.title, titleEn: i.snippet.title,
              channel: i.snippet.channelTitle, channelId: i.snippet.channelId,
              channelShort: (i.snippet.channelTitle || 'YT').slice(0,2),
              category: cat, duration: cfg.eventType === 'live' ? 'مباشر' : 'HD',
              publishedAr: (i.snippet.publishedAt || '').slice(0, 10),
              publishedEn: (i.snippet.publishedAt || '').slice(0, 10)
            }));
            if (items.length) {
              // Fetch real channel logos
              const cids = [...new Set(items.map(x => x.channelId).filter(Boolean))].slice(0, 30);
              if (cids.length) {
                try {
                  const cr = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${cids.join(',')}&key=${encodeURIComponent(key)}`);
                  const cd = await cr.json();
                  const map = {};
                  (cd.items || []).forEach(c => { map[c.id] = c.snippet?.thumbnails?.default?.url || ''; });
                  items.forEach(x => { if (map[x.channelId]) x.channelLogo = map[x.channelId]; });
                } catch (_) {}
              }
              state.videos = items;
              renderHomeFeed();
              showToast(`تم تحديث قسم ${btn.textContent.trim()} (${items.length} فيديو حقيقي)`);
            }
          } catch (err) {
            showToast('تعذّر جلب القسم: ' + err.message);
          }
        });
      });

      // --- 2. YouTube-Exact «أنت / المكتبة» Profile + Horizontal History + Stacked Playlists ---
      const renderYouProfileSection = () => {
        const avEl = document.getElementById('youProfileAvatar');
        const nameEl = document.getElementById('youProfileName');
        const handleEl = document.getElementById('youProfileHandle');
        if (state.googleProfile?.name) {
          if (nameEl) nameEl.textContent = state.googleProfile.name;
          if (handleEl) handleEl.innerHTML = `${window.wmIcon('check','wm-ico-check')} حساب Google / YouTube متصل`;
          if (avEl && state.googleProfile.logo) avEl.innerHTML = `<img src="${escapeHtml(state.googleProfile.logo)}" class="w-full h-full object-cover" alt="" />`;
        } else if (state.ytApiKey) {
          if (nameEl) nameEl.textContent = 'حساب وَمِيض (YouTube حقيقي)';
          if (handleEl) handleEl.textContent = `متصل بـ YouTube Data API v3 • الموقع: ${state.regionCode || 'SA'}`;
        }

        // Horizontal History Strip with watch progress bar
        const hStrip = document.getElementById('youHorizontalHistory');
        if (hStrip) {
          const hist = (state.historyIds || []).map(id => state.videos.find(v => v.id === id)).filter(Boolean).slice(0, 12);
          if (!hist.length) {
            hStrip.innerHTML = '<div class="text-xs t-muted py-3">سجل المشاهدة فارغ حالياً — شغّل أي فيديو ليظهر هنا.</div>';
          } else {
            hStrip.innerHTML = hist.map(v => {
              const savedSec = Number(state.playbackPositions?.[v.id] || 0);
              const pct = savedSec > 5 ? Math.min(95, Math.max(15, Math.round((savedSec / 600) * 100))) : 35;
              return `
                <button type="button" data-you-play="${escapeHtml(v.id)}" class="shrink-0 w-40 text-right space-y-1.5 group">
                  <div class="relative aspect-video rounded-xl overflow-hidden bg-black/40 border border-[var(--glass-border)]">
                    <img src="https://i.ytimg.com/vi/${escapeHtml(v.id)}/mqdefault.jpg" class="w-full h-full object-cover" loading="lazy" alt="" />
                    <div class="yt-progress-track"><div class="yt-progress-fill" style="width:${pct}%"></div></div>
                  </div>
                  <div class="text-[11px] font-bold t-primary line-clamp-2 leading-snug">${escapeHtml(v.titleAr || v.titleEn)}</div>
                  <div class="text-[10px] t-muted truncate">${escapeHtml(v.channel)}</div>
                </button>`;
            }).join('');
            hStrip.querySelectorAll('[data-you-play]').forEach(b => {
              b.addEventListener('click', () => playVideo(b.dataset.youPlay, true));
            });
          }
        }

        // Stacked Playlists (المشاهدة لاحقاً / فيديوهات أعجبتك / قائمة التشغيل)
        const plBox = document.getElementById('youStackedPlaylists');
        if (plBox) {
          const defs = [
            { id: 'saved', title: 'المشاهدة لاحقاً', ids: state.savedIds || [], tabBtn: 'libTabSaved' },
            { id: 'liked', title: 'فيديوهات أعجبتك', ids: state.likedIds || [], tabBtn: 'libTabLiked' },
            { id: 'queue', title: 'قائمة المحتوى التالي', ids: state.queueIds || [], tabBtn: 'libTabQueue' }
          ];
          plBox.innerHTML = defs.map(d => {
            const firstId = d.ids[0] || '';
            return `
              <button type="button" data-you-pl="${d.tabBtn}" class="glass-panel p-2.5 flex items-center gap-3 text-right hover:border-[#C9A96E]/50 transition-all">
                <div class="w-20 aspect-video rounded-xl overflow-hidden bg-[#162238] border border-[var(--glass-border)] shrink-0 flex items-center justify-center">
                  ${firstId ? `<img src="https://i.ytimg.com/vi/${escapeHtml(firstId)}/mqdefault.jpg" class="w-full h-full object-cover" alt="" />` : `<i data-lucide="list-video" class="w-5 h-5 text-[#C9A96E]"></i>`}
                </div>
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-bold t-primary truncate">${d.title}</div>
                  <div class="text-[10px] t-muted mt-0.5">${d.ids.length} فيديو • خاص</div>
                </div>
              </button>`;
          }).join('');
          plBox.querySelectorAll('[data-you-pl]').forEach(b => {
            b.addEventListener('click', () => document.getElementById(b.dataset.youPl)?.click());
          });
        }
      };

      document.getElementById('youOpenSettingsBtn')?.addEventListener('click', () => document.getElementById('openSettingsWindowBtn')?.click());
      document.getElementById('youSwitchAccountBtn')?.addEventListener('click', () => document.getElementById('accountModal')?.classList.remove('hidden'));
      document.getElementById('youKeyConnectBtn')?.addEventListener('click', () => document.getElementById('accountModal')?.classList.remove('hidden'));
      document.getElementById('youStudyProgressBtn')?.addEventListener('click', () => document.getElementById('openStudyStudioBtn')?.click());
      document.getElementById('youHistoryHeaderBtn')?.addEventListener('click', () => document.getElementById('openFullHistoryBtn')?.click());
      document.getElementById('youHistoryViewAllBtn')?.addEventListener('click', () => document.getElementById('openFullHistoryBtn')?.click());

      // --- 3. YouTube-Exact Complete Settings Window (Matches 74743.mp4 02:49–02:58) ---
      const _origRenderSettingsV7 = renderSettingsWindow;
      renderSettingsWindow = function() {
        const rail = document.getElementById('settingsCatRail');
        const pane = document.getElementById('settingsContentPane');
        if (!rail || !pane) return _origRenderSettingsV7();

        const YT_SETTINGS_SECTIONS = [
          { id: 'yt_general', icon: 'sliders', label: 'الإعدادات العامة' },
          { id: 'yt_account', icon: 'user-check', label: 'الحساب وYouTube' },
          { id: 'yt_video', icon: 'film', label: 'الفيديو والصوت والجودة' },
          { id: 'yt_time', icon: 'clock', label: 'إدارة الوقت والخصوصية' },
          { id: 'yt_about', icon: 'info', label: 'النسخ الاحتياطي ولمحة' }
        ];
        if (!YT_SETTINGS_SECTIONS.some(s => s.id === state.activeSettingsTab)) {
          state.activeSettingsTab = 'yt_general';
        }

        rail.innerHTML = YT_SETTINGS_SECTIONS.map(tb => `
          <button type="button" data-stab="${tb.id}" class="water-pill ${state.activeSettingsTab === tb.id ? 'active' : ''} shrink-0 px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2.5 text-start">
            <i data-lucide="${tb.icon}" class="w-4 h-4 shrink-0 text-[#C9A96E]"></i>
            <span>${tb.label}</span>
          </button>`).join('');

        rail.querySelectorAll('[data-stab]').forEach(b => b.addEventListener('click', () => {
          state.activeSettingsTab = b.getAttribute('data-stab');
          renderSettingsWindow();
          if (window.lucide) lucide.createIcons();
        }));

        if (state.activeSettingsTab === 'yt_general') {
          pane.innerHTML = `
            <div class="space-y-2.5">
              <div class="yt-set-group">الإعدادات العامة (مطابقة ليوتيوب)</div>
              <button type="button" id="ytSetThemeRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">المظهر</div><div class="text-[11px] t-muted">تحديد خيارك المفضّل بين المظهر الداكن أو الفاتح</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">${state.theme === 'dark' ? 'داكن' : 'فاتح'}</span>
              </button>
              <button type="button" id="ytSetZeroShortsRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">إيقاف فيديوهات Shorts نهائياً</div><div class="text-[11px] t-muted">حظر وإخفاء كل الشورتس من الرئيسية والبحث والقنوات</div></div>
                <span class="text-xs font-bold ${state.blockShorts ? 'text-emerald-300' : 't-muted'}">${state.blockShorts ? 'مفعّل' : 'متوقف'}</span>
              </button>
              <button type="button" id="ytSetRotateShortsRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">تدوير الجهاز لعرض فيديوهات Shorts</div><div class="text-[11px] t-muted">السماح بالوضع الأفقي عند تدوير الجوال</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">${state.rotateShorts ? 'مفعّل' : 'متوقف'}</span>
              </button>
              <button type="button" id="ytSetFeedPlayRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">التشغيل في الخلاصات</div><div class="text-[11px] t-muted">معاينة الفيديوهات أثناء التمرير</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">${state.feedAutoplay ? 'دائماً' : 'متوقف'}</span>
              </button>
              <div class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">الموقع الجغرافي</div><div class="text-[11px] t-muted">يحدد المحتوى الرائج والأخبار المحلية</div></div>
                <select id="ytRegionSelect" class="glass-panel px-2.5 py-1 text-xs t-primary focus:outline-none">
                  <option value="SA" ${state.regionCode==='SA'?'selected':''}>المملكة العربية السعودية</option>
                  <option value="AE" ${state.regionCode==='AE'?'selected':''}>الإمارات</option>
                  <option value="KW" ${state.regionCode==='KW'?'selected':''}>الكويت</option>
                  <option value="EG" ${state.regionCode==='EG'?'selected':''}>مصر</option>
                  <option value="US" ${state.regionCode==='US'?'selected':''}>الولايات المتحدة</option>
                </select>
              </div>
              <button type="button" id="ytSetRestrictedRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">وضع تقييد المحتوى</div><div class="text-[11px] t-muted">يساعد على تصفية الفيديوهات غير المناسبة تلقائياً</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">${state.restrictedMode ? 'مفعّل' : 'متوقف'}</span>
              </button>
              <button type="button" id="ytSetStatsNerdsRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">تفعيل الإحصاءات التقنية (Stats for Nerds)</div><div class="text-[11px] t-muted">عرض بيانات المشغّل التقنية والدقة فوق الفيديو</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">${state.statsForNerds ? 'مفعّل' : 'متوقف'}</span>
              </button>
            </div>`;
          document.getElementById('ytSetThemeRow')?.addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; savePrefs(); renderThemeAndLang(); renderSettingsWindow(); });
          document.getElementById('ytSetZeroShortsRow')?.addEventListener('click', () => { document.getElementById('quickToggleShortsBtn')?.click(); renderSettingsWindow(); });
          document.getElementById('ytSetRotateShortsRow')?.addEventListener('click', () => { state.rotateShorts = !state.rotateShorts; savePrefs(); renderSettingsWindow(); });
          document.getElementById('ytSetFeedPlayRow')?.addEventListener('click', () => { state.feedAutoplay = !state.feedAutoplay; savePrefs(); renderSettingsWindow(); });
          document.getElementById('ytRegionSelect')?.addEventListener('change', (e) => { state.regionCode = e.target.value; savePrefs(); showToast('تم تحديث الموقع الجغرافي'); });
          document.getElementById('ytSetRestrictedRow')?.addEventListener('click', () => { state.restrictedMode = !state.restrictedMode; savePrefs(); renderSettingsWindow(); });
          document.getElementById('ytSetStatsNerdsRow')?.addEventListener('click', () => { state.statsForNerds = !state.statsForNerds; savePrefs(); updateStatsForNerdsOverlay(); renderSettingsWindow(); });
        } else if (state.activeSettingsTab === 'yt_account') {
          pane.innerHTML = `
            <div class="space-y-3">
              <div class="yt-set-group">الحساب وربط YouTube الحقيقي</div>
              <div class="glass-panel p-4 space-y-2.5">
                <div class="text-xs font-bold t-primary">YouTube Data API v3 Key</div>
                <div class="flex gap-2">
                  <input id="swYtApiKeyInput" type="password" value="${escapeHtml(state.ytApiKey || '')}" placeholder="AIzaSy..." class="flex-1 glass-panel px-3 py-2 text-xs t-primary focus:outline-none" dir="ltr" />
                  <button type="button" id="swSaveApiKeyBtn" class="brand-btn px-4 py-2 text-xs font-bold">حفظ</button>
                </div>
                <button type="button" id="swOpenKeyGuideBtn" class="water-pill px-3 py-1.5 text-[11px] font-bold text-[#C9A96E]">كيف أستخرج المفتاح؟ (شرح خطوة بخطوة)</button>
              </div>
              <button type="button" id="ytOpenMultiAccRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">تبديل الحساب أو إدارته</div><div class="text-[11px] t-muted">ربط عدة حسابات Google / YouTube أو الاستيراد</div></div>
                <i data-lucide="chevron-left" class="w-4 h-4 t-muted"></i>
              </button>
              <button type="button" id="ytOpenAllSubsRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">الإشعارات وإدارة الاشتراكات</div><div class="text-[11px] t-muted">تخصيص جرس الإشعارات لكل قناة مشترك فيها</div></div>
                <i data-lucide="chevron-left" class="w-4 h-4 t-muted"></i>
              </button>
            </div>`;
          document.getElementById('ytOpenMultiAccRow')?.addEventListener('click', () => { document.getElementById('settingsWindowOverlay')?.classList.add('hidden'); document.getElementById('accountModal')?.classList.remove('hidden'); });
          document.getElementById('ytOpenAllSubsRow')?.addEventListener('click', () => { document.getElementById('settingsWindowOverlay')?.classList.add('hidden'); document.getElementById('openAllSubsModalBtn')?.click(); });
        } else if (state.activeSettingsTab === 'yt_video') {
          pane.innerHTML = `
            <div class="space-y-2.5">
              <div class="yt-set-group">إعدادات الفيديو والصوت المفضّلة</div>
              <div class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">الجودة المفضّلة</div><div class="text-[11px] t-muted">تطبيق تلقائي حسب سرعة الإنترنت</div></div>
                <select id="ytQualityPrefSel" class="glass-panel px-2.5 py-1 text-xs t-primary focus:outline-none">
                  <option value="auto" ${state.preferredQuality==='auto'?'selected':''}>تلقائي (مقترح)</option>
                  <option value="hd1080" ${state.preferredQuality==='hd1080'?'selected':''}>أعلى جودة (1080p)</option>
                  <option value="hd720" ${state.preferredQuality==='hd720'?'selected':''}>جودة عالية (720p)</option>
                  <option value="medium" ${state.preferredQuality==='medium'?'selected':''}>توفير البيانات (360p)</option>
                </select>
              </div>
              <button type="button" id="ytAutoplayRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">التشغيل التلقائي للفيديو التالي</div><div class="text-[11px] t-muted">الانتقال تلقائياً للمقطع التالي في القائمة</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">${state.autoplayNext ? 'مفعّل' : 'متوقف'}</span>
              </button>
              <button type="button" id="ytDataSaverRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">توفير البيانات</div><div class="text-[11px] t-muted">تقليل استهلاك الباقة على الجوال</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">${state.dataSaver ? 'مفعّل' : 'متوقف'}</span>
              </button>
              <button type="button" id="ytAccessRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">أدوات تمكين الوصول (اللمس المباشر)</div><div class="text-[11px] t-muted">يتيح أزرار التحكم المباشرة على مشغل YouTube</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">متاح بالمشغّل</span>
              </button>
            </div>`;
          document.getElementById('ytQualityPrefSel')?.addEventListener('change', (e) => { state.preferredQuality = e.target.value; savePrefs(); showToast('تم حفظ تفضيل الجودة'); });
          document.getElementById('ytAutoplayRow')?.addEventListener('click', () => { state.autoplayNext = !state.autoplayNext; savePrefs(); renderSettingsWindow(); });
          document.getElementById('ytDataSaverRow')?.addEventListener('click', () => { state.dataSaver = !state.dataSaver; savePrefs(); renderSettingsWindow(); });
        } else if (state.activeSettingsTab === 'yt_time') {
          pane.innerHTML = `
            <div class="space-y-2.5">
              <div class="yt-set-group">إدارة الوقت والخصوصية</div>
              <button type="button" id="ytManageHistRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">إدارة كل السجل</div><div class="text-[11px] t-muted">عرض والبحث في سجل المشاهدة الكامل</div></div>
                <i data-lucide="chevron-left" class="w-4 h-4 t-muted"></i>
              </button>
              <button type="button" id="ytPauseHistRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">إيقاف سجل المشاهدة مؤقتاً</div><div class="text-[11px] t-muted">عدم تسجيل المقاطع التي تشاهدها الآن</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">${state.pauseHistory ? 'موقّف مؤقتاً' : 'يسجّل'}</span>
              </button>
              <button type="button" id="ytClearHistRow" class="yt-set-row text-red-300">
                <div><div class="text-xs font-bold">محو سجل المشاهدة</div><div class="text-[11px] opacity-80">حذف جميع الفيديوهات المسجلة محلياً</div></div>
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>`;
          document.getElementById('ytManageHistRow')?.addEventListener('click', () => { document.getElementById('settingsWindowOverlay')?.classList.add('hidden'); document.getElementById('openFullHistoryBtn')?.click(); });
          document.getElementById('ytPauseHistRow')?.addEventListener('click', () => { state.pauseHistory = !state.pauseHistory; savePrefs(); renderSettingsWindow(); });
          document.getElementById('ytClearHistRow')?.addEventListener('click', () => { state.historyIds = []; savePrefs(); renderYouProfileSection(); showToast('تم محو سجل المشاهدة'); });
        } else {
          pane.innerHTML = `
            <div class="space-y-2.5">
              <div class="yt-set-group">المساعدة والسياسة والنسخ الاحتياطي</div>
              <button type="button" id="ytBackupRow" class="yt-set-row">
                <div><div class="text-xs font-bold t-primary">تصدير نسخة احتياطية آمنة (JSON)</div><div class="text-[11px] t-muted">يحفظ قوائمك وبطاقاتك واشتراكاتك بدون تضمين مفاتيحك السرية</div></div>
                <i data-lucide="download" class="w-4 h-4 text-[#C9A96E]"></i>
              </button>
              <div class="glass-panel p-4 text-xs t-secondary leading-relaxed">
                <div class="font-bold text-[#C9A96E] mb-1">وَمِيض — WAMEED Personal YouTube Studio</div>
                نسخة HTML/JS متكاملة ببيانات YouTube Data API v3 الحقيقية، بدون إعلانات، وبتخزين محلي خاص على جهازك فقط.
              </div>
            </div>`;
          document.getElementById('ytBackupRow')?.addEventListener('click', () => document.getElementById('exportBackupBtn')?.click());
        }
      };

      // --- 4. Stats for Nerds Live Updater ---
      function updateStatsForNerdsOverlay() {
        const box = document.getElementById('statsForNerdsOverlay');
        const body = document.getElementById('statsForNerdsBody');
        if (!box || !body) return;
        box.classList.toggle('hidden', !state.statsForNerds);
        if (!state.statsForNerds) return;
        let cur = 0, dur = 0, rate = 1;
        try {
          if (typeof ytPlayer !== 'undefined' && ytPlayer?.getCurrentTime) cur = Math.floor(ytPlayer.getCurrentTime() || 0);
          if (typeof ytPlayer !== 'undefined' && ytPlayer?.getDuration) dur = Math.floor(ytPlayer.getDuration() || 0);
          if (typeof ytPlayer !== 'undefined' && ytPlayer?.getPlaybackRate) rate = ytPlayer.getPlaybackRate() || 1;
        } catch (_) {}
        body.innerHTML = `
          <div>Video ID: ${escapeHtml(state.currentVideoId || '—')}</div>
          <div>Quality Pref: ${escapeHtml(state.preferredQuality || 'auto')} | Speed: ${rate}x</div>
          <div>Position: ${cur}s / ${dur}s</div>
          <div>Filter: ${escapeHtml(state.videoFilter || 'normal')} | Bright: ${state.videoBrightness || 100}%</div>
          <div>Region: ${escapeHtml(state.regionCode || 'SA')}</div>`;
      }
      document.getElementById('closeStatsNerdsBtn')?.addEventListener('click', () => {
        state.statsForNerds = false; savePrefs(); updateStatsForNerdsOverlay();
      });
      setInterval(() => { if (state.statsForNerds) updateStatsForNerdsOverlay(); }, 2000);

      // Sync You Profile on load & on view switch
      const _origSetViewV7 = setView;
      setView = function(v) {
        _origSetViewV7(v);
        if (v === 'library') renderYouProfileSection();
      };
      renderYouProfileSection();
      updateStatsForNerdsOverlay();
    }


    function initWameedYouTubeCompleteV8() {
      if (window.__wameedV8Init) return;
      window.__wameedV8Init = true;

      // 1. Default new V8 preferences
      if (typeof state.seekStepSeconds !== 'number') state.seekStepSeconds = 10;
      if (typeof state.zoomToFill !== 'boolean') state.zoomToFill = false;
      if (typeof state.breakReminderMins !== 'number') state.breakReminderMins = 0;
      if (typeof state.bedtimeReminder !== 'boolean') state.bedtimeReminder = false;
      if (!state.bedtimeStart) state.bedtimeStart = '23:00';
      if (!state.bedtimeEnd) state.bedtimeEnd = '07:00';
      if (typeof state.pauseSearchHistory !== 'boolean') state.pauseSearchHistory = false;
      if (!Array.isArray(state.hiddenVideoIds)) state.hiddenVideoIds = [];
      if (!Array.isArray(state.hiddenChannelNames)) state.hiddenChannelNames = [];
      if (!Array.isArray(state.customPlaylists)) state.customPlaylists = [];
      if (!state.notifPrefs) state.notifPrefs = { digest: false, subs: true, replies: true };

      // 2. Clean Home layout: move Shorts shelf BELOW main video grid so videos appear immediately
      const homeGrid = document.getElementById('videoGrid');
      const shortsShelf = document.getElementById('homeShortsShelf');
      if (homeGrid && shortsShelf && homeGrid.parentElement === shortsShelf.parentElement) {
        homeGrid.after(shortsShelf);
      }

      // 3. Mini-player progress bar + swipe-to-dismiss polish (74744.mp4)
      const miniDock = document.getElementById('miniPlayerDock');
      if (miniDock && !document.getElementById('miniPlayerProgressTrack')) {
        const track = document.createElement('div');
        track.id = 'miniPlayerProgressTrack';
        track.innerHTML = '<div id="miniPlayerProgressBar"></div>';
        miniDock.appendChild(track);
        setInterval(() => {
          const bar = document.getElementById('miniPlayerProgressBar');
          if (!bar || miniDock.classList.contains('hidden')) return;
          try {
            if (typeof ytPlayer !== 'undefined' && ytPlayer?.getCurrentTime && ytPlayer?.getDuration) {
              const d = ytPlayer.getDuration() || 0;
              const c = ytPlayer.getCurrentTime() || 0;
              if (d > 0) bar.style.width = Math.min(100, Math.max(2, (c / d) * 100)).toFixed(1) + '%';
            }
          } catch (_) {}
        }, 1000);
      }

      // 4. Player Lock Screen Overlay + Watch Quick Controls (Lock + Loop + Autoplay)
      const playerStage = document.getElementById('playerStage');
      if (playerStage && !document.getElementById('playerLockOverlay')) {
        const lockOv = document.createElement('div');
        lockOv.id = 'playerLockOverlay';
        lockOv.className = 'hidden';
        lockOv.innerHTML = '<button id="unlockPlayerBtn" type="button" class="water-pill active px-4 py-2 text-xs font-bold shadow-lg inline-flex items-center gap-1.5">' + window.wmIcon("lock","wm-ico-gold") + ' الشاشة مقفلة — انقر لإلغاء القفل</button>';
        playerStage.appendChild(lockOv);
        lockOv.addEventListener('click', (e) => {
          e.stopPropagation();
          if (e.target.id === 'unlockPlayerBtn') {
            lockOv.classList.add('hidden');
            showToast('تم فتح قفل الشاشة');
          }
        });
      }

      // Apply Zoom-to-fill state
      function applyZoomToFill() {
        document.documentElement.classList.toggle('wm-zoom-fill', Boolean(state.zoomToFill));
      }
      applyZoomToFill();

      // Inject Lock Screen & Description trigger into Watch actions bar
      const copyBtn = document.getElementById('copyLinkBtn');
      if (copyBtn && copyBtn.parentElement && !document.getElementById('watchLockBtn')) {
        const lockBtn = document.createElement('button');
        lockBtn.id = 'watchLockBtn';
        lockBtn.type = 'button';
        lockBtn.className = 'water-pill px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5';
        lockBtn.innerHTML = window.wmIcon("lock","wm-ico-gold") + '<span>قفل الشاشة</span>';
        lockBtn.addEventListener('click', () => {
          document.getElementById('playerLockOverlay')?.classList.remove('hidden');
          showToast('تم قفل شاشة المشغّل');
        });
        copyBtn.parentElement.appendChild(lockBtn);
      }

      // 5. YouTube-Exact Share Sheet (نسخ الرابط + نسخ رابط اللحظة + واتساب/تيليجرام/X)
      let shareVideoRef = null;
      function fmtSecs(sec) {
        const s = Math.max(0, Math.floor(sec || 0));
        const m = Math.floor(s / 60), r = s % 60;
        return `${m}:${String(r).padStart(2, '0')}`;
      }
      function getShareUrl() {
        const id = shareVideoRef?.id || state.currentVideoId || '';
        const base = id ? `https://youtu.be/${id}` : window.location.href;
        const atTime = document.getElementById('ytShareAtTimeChk')?.checked;
        let cur = 0;
        try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.getCurrentTime) cur = Math.floor(ytPlayer.getCurrentTime() || 0); } catch (_) {}
        return (atTime && cur > 0 && id) ? `${base}?t=${cur}` : base;
      }
      function updateSharePreview() {
        const pv = document.getElementById('ytShareUrlPreview');
        const tv = document.getElementById('ytShareTimeVal');
        let cur = 0;
        try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.getCurrentTime) cur = Math.floor(ytPlayer.getCurrentTime() || 0); } catch (_) {}
        if (tv) tv.textContent = fmtSecs(cur);
        if (pv) pv.textContent = getShareUrl();
      }
      function openYtShareSheet(video) {
        shareVideoRef = video || (typeof getVideoById === 'function' ? getVideoById(state.currentVideoId) : null);
        const chk = document.getElementById('ytShareAtTimeChk');
        if (chk) chk.checked = false;
        updateSharePreview();
        document.getElementById('ytShareSheet')?.classList.remove('hidden');
      }
      window.openYtShareSheet = openYtShareSheet;

      document.getElementById('ytShareAtTimeChk')?.addEventListener('change', updateSharePreview);
      document.getElementById('closeYtShareSheetBtn')?.addEventListener('click', () => document.getElementById('ytShareSheet')?.classList.add('hidden'));
      document.getElementById('ytShareSheet')?.addEventListener('click', (e) => { if (e.target.id === 'ytShareSheet') e.target.classList.add('hidden'); });
      document.getElementById('ytShareCopyBtn')?.addEventListener('click', async () => {
        const url = getShareUrl();
        try { await navigator.clipboard.writeText(url); } catch (_) {
          const ta = document.createElement('textarea'); ta.value = url; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        }
        showToast('تم نسخ الرابط: ' + url);
        document.getElementById('ytShareSheet')?.classList.add('hidden');
      });
      document.getElementById('ytShareWaBtn')?.addEventListener('click', () => {
        window.open('https://wa.me/?text=' + encodeURIComponent((shareVideoRef?.title ? shareVideoRef.title + ' ' : '') + getShareUrl()), '_blank', 'noopener');
      });
      document.getElementById('ytShareTgBtn')?.addEventListener('click', () => {
        window.open('https://t.me/share/url?url=' + encodeURIComponent(getShareUrl()) + '&text=' + encodeURIComponent(shareVideoRef?.title || ''), '_blank', 'noopener');
      });
      document.getElementById('ytShareXBtn')?.addEventListener('click', () => {
        window.open('https://x.com/intent/tweet?url=' + encodeURIComponent(getShareUrl()) + '&text=' + encodeURIComponent(shareVideoRef?.title || ''), '_blank', 'noopener');
      });
      document.getElementById('ytShareNativeBtn')?.addEventListener('click', async () => {
        const url = getShareUrl();
        if (navigator.share) {
          try { await navigator.share({ title: shareVideoRef?.title || 'وَمِيض', url }); } catch (_) {}
        } else {
          document.getElementById('ytShareCopyBtn')?.click();
        }
      });

      // Wire Watch copy/share button to open Share Sheet
      if (copyBtn) {
        copyBtn.addEventListener('click', (e) => {
          e.preventDefault(); e.stopImmediatePropagation();
          openYtShareSheet(typeof getVideoById === 'function' ? getVideoById(state.currentVideoId) : null);
        }, true);
      }

      // 6. YouTube Description & Clickable Timestamps Sheet (tap #watchTitle)
      const watchTitle = document.getElementById('watchTitle');
      function openYtDescSheet() {
        const v = typeof getVideoById === 'function' ? getVideoById(state.currentVideoId) : null;
        if (!v) return;
        document.getElementById('ytDescTitle').textContent = v.title || '';
        document.getElementById('ytDescLikes').textContent = v.likes || v.likeCount || '—';
        document.getElementById('ytDescViews').textContent = v.views || '—';
        document.getElementById('ytDescDate').textContent = v.publishedAt ? String(v.publishedAt).slice(0, 10) : (v.timeAgo || 'حديث');
        const rawDesc = v.description || `${v.title}\n\nالقناة: ${v.channel || ''}\nالتصنيف: ${v.category || ''}\n\n00:00 المقدمة\n02:30 المحور الرئيسي\n08:00 الخلاصة`;
        const bodyEl = document.getElementById('ytDescBody');
        bodyEl.innerHTML = escapeHtml(rawDesc).replace(/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/g, '<button type="button" class="text-[#C9A96E] font-bold underline" data-seek-ts="$1">$1</button>');
        bodyEl.querySelectorAll('[data-seek-ts]').forEach(btn => {
          btn.addEventListener('click', () => {
            const parts = btn.dataset.seekTs.split(':').map(Number);
            const secs = parts.length === 3 ? parts[0]*3600 + parts[1]*60 + parts[2] : parts[0]*60 + parts[1];
            try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.seekTo) ytPlayer.seekTo(secs, true); } catch (_) {}
            document.getElementById('ytDescSheet')?.classList.add('hidden');
            showToast('الانتقال إلى ' + btn.dataset.seekTs);
          });
        });
        document.getElementById('ytDescGoChannelBtn').onclick = () => {
          document.getElementById('ytDescSheet')?.classList.add('hidden');
          if (typeof openChannelPage === 'function') openChannelPage(v.channelId || v.channel, v.channel);
        };
        document.getElementById('ytDescShareBtn').onclick = () => {
          document.getElementById('ytDescSheet')?.classList.add('hidden');
          openYtShareSheet(v);
        };
        document.getElementById('ytDescSheet')?.classList.remove('hidden');
      }
      if (watchTitle) {
        watchTitle.style.cursor = 'pointer';
        watchTitle.title = 'اضغط لعرض الوصف الكامل والفصول';
        watchTitle.addEventListener('click', openYtDescSheet);
      }
      document.getElementById('closeYtDescSheetBtn')?.addEventListener('click', () => document.getElementById('ytDescSheet')?.classList.add('hidden'));
      document.getElementById('ytDescSheet')?.addEventListener('click', (e) => { if (e.target.id === 'ytDescSheet') e.target.classList.add('hidden'); });

      // 7. Save to Playlist Picker Sheet + Custom Playlists
      let pickerVideoId = null;
      function openYtPlaylistPicker(videoId) {
        pickerVideoId = videoId || state.currentVideoId;
        if (!pickerVideoId) return;
        renderPlaylistPickerList();
        document.getElementById('ytPlaylistPickerSheet')?.classList.remove('hidden');
      }
      window.openYtPlaylistPicker = openYtPlaylistPicker;
      function renderPlaylistPickerList() {
        const list = document.getElementById('ytPlaylistPickerList');
        if (!list) return;
        const inWL = Array.isArray(state.watchLater) && state.watchLater.includes(pickerVideoId);
        let rows = `
          <label class="glass-panel p-3 flex items-center justify-between cursor-pointer">
            <span class="text-xs font-bold t-primary">${window.wmIcon('timer','wm-ico-gold')} المشاهدة لاحقاً</span>
            <input type="checkbox" data-pl-builtin="wl" ${inWL ? 'checked' : ''} class="accent-[#C9A96E] w-4 h-4">
          </label>`;
        (state.customPlaylists || []).forEach((pl, idx) => {
          const has = (pl.videoIds || []).includes(pickerVideoId);
          rows += `
            <label class="glass-panel p-3 flex items-center justify-between cursor-pointer">
              <span class="text-xs font-bold t-primary">${window.wmIcon('folder','wm-ico-gold')} ${escapeHtml(pl.name)} <span class="t-muted font-normal">(${(pl.videoIds || []).length})</span></span>
              <input type="checkbox" data-pl-idx="${idx}" ${has ? 'checked' : ''} class="accent-[#C9A96E] w-4 h-4">
            </label>`;
        });
        list.innerHTML = rows;
        list.querySelector('[data-pl-builtin="wl"]')?.addEventListener('change', (e) => {
          if (!Array.isArray(state.watchLater)) state.watchLater = [];
          if (e.target.checked) { if (!state.watchLater.includes(pickerVideoId)) state.watchLater.unshift(pickerVideoId); }
          else state.watchLater = state.watchLater.filter(x => x !== pickerVideoId);
          savePrefs(); showToast(e.target.checked ? 'تم الحفظ في المشاهدة لاحقاً' : 'تمت الإزالة من المشاهدة لاحقاً');
        });
        list.querySelectorAll('[data-pl-idx]').forEach(chk => {
          chk.addEventListener('change', () => {
            const pl = state.customPlaylists[Number(chk.dataset.plIdx)];
            if (!pl) return;
            if (!Array.isArray(pl.videoIds)) pl.videoIds = [];
            if (chk.checked) { if (!pl.videoIds.includes(pickerVideoId)) pl.videoIds.unshift(pickerVideoId); }
            else pl.videoIds = pl.videoIds.filter(x => x !== pickerVideoId);
            savePrefs(); renderPlaylistPickerList();
            showToast(chk.checked ? `تم الحفظ في "${pl.name}"` : `تمت الإزالة من "${pl.name}"`);
          });
        });
      }
      document.getElementById('ytCreatePlaylistBtn')?.addEventListener('click', () => {
        const inp = document.getElementById('ytNewPlaylistNameInput');
        const name = (inp?.value || '').trim();
        if (!name) return showToast('أدخل اسم القائمة أولاً');
        if (!Array.isArray(state.customPlaylists)) state.customPlaylists = [];
        state.customPlaylists.unshift({ id: 'pl_' + Date.now(), name, videoIds: pickerVideoId ? [pickerVideoId] : [] });
        if (inp) inp.value = '';
        savePrefs(); renderPlaylistPickerList();
        showToast('تم إنشاء القائمة: ' + name);
      });
      document.getElementById('closeYtPlaylistPickerBtn')?.addEventListener('click', () => document.getElementById('ytPlaylistPickerSheet')?.classList.add('hidden'));
      document.getElementById('ytPlaylistPickerSheet')?.addEventListener('click', (e) => { if (e.target.id === 'ytPlaylistPickerSheet') e.target.classList.add('hidden'); });

      // 8. Enhance 3-Dot Video Menu (#videoMenuSheet) with Not Interested, Don't Recommend Channel, Playlist Picker, Share Sheet
      const menuSheet = document.getElementById('videoMenuSheet');
      if (menuSheet && !document.getElementById('vmNotInterestedBtn')) {
        const btnWrap = menuSheet.querySelector('.space-y-2, .grid, .flex-col') || menuSheet.firstElementChild;
        if (btnWrap) {
          const extra = document.createElement('div');
          extra.className = 'space-y-2 pt-2 border-t border-white/10';
          extra.innerHTML = `
            <button id="vmSavePlaylistBtn" type="button" class="water-pill w-full py-2.5 px-3 text-xs font-bold text-right flex items-center gap-2">${window.wmIcon('folder','wm-ico-gold')}<span>الحفظ في قائمة تشغيل</span></button>
            <button id="vmShareSheetBtn" type="button" class="water-pill w-full py-2.5 px-3 text-xs font-bold text-right flex items-center gap-2">${window.wmIcon('arrowUpRight','wm-ico-gold')}<span>مشاركة / نسخ رابط اللحظة</span></button>
            <button id="vmNotInterestedBtn" type="button" class="water-pill w-full py-2.5 px-3 text-xs font-bold text-right flex items-center gap-2">${window.wmIcon('ban','wm-ico-gold')}<span>عدم الاهتمام</span></button>
            <button id="vmHideChannelBtn" type="button" class="water-pill w-full py-2.5 px-3 text-xs font-bold text-right flex items-center gap-2">${window.wmIcon('volumeX','wm-ico-gold')}<span>عدم اقتراح هذه القناة</span></button>
          `;
          btnWrap.appendChild(extra);
          document.getElementById('vmSavePlaylistBtn')?.addEventListener('click', () => {
            const vid = menuSheet.dataset.videoId || state.currentVideoId;
            menuSheet.classList.add('hidden');
            openYtPlaylistPicker(vid);
          });
          document.getElementById('vmShareSheetBtn')?.addEventListener('click', () => {
            const vid = menuSheet.dataset.videoId || state.currentVideoId;
            menuSheet.classList.add('hidden');
            openYtShareSheet(typeof getVideoById === 'function' ? getVideoById(vid) : null);
          });
          document.getElementById('vmNotInterestedBtn')?.addEventListener('click', () => {
            const vid = menuSheet.dataset.videoId;
            menuSheet.classList.add('hidden');
            if (vid && !state.hiddenVideoIds.includes(vid)) {
              state.hiddenVideoIds.push(vid);
              savePrefs();
              document.querySelectorAll(`[data-video-id="${vid}"], [data-watch-id="${vid}"]`).forEach(el => {
                const card = el.closest('article, .video-card'); if (card) card.style.display = 'none';
              });
              showToast('تم إخفاء الفيديو (عدم الاهتمام)');
            }
          });
          document.getElementById('vmHideChannelBtn')?.addEventListener('click', () => {
            const vid = menuSheet.dataset.videoId;
            const v = typeof getVideoById === 'function' ? getVideoById(vid) : null;
            menuSheet.classList.add('hidden');
            if (v?.channel && !state.hiddenChannelNames.includes(v.channel)) {
              state.hiddenChannelNames.push(v.channel);
              savePrefs();
              if (typeof renderHomeFeed === 'function') renderHomeFeed();
              showToast(`لن يتم اقتراح قناة "${v.channel}" مجدداً`);
            }
          });
        }
      }

      // 9. Break Reminder active timer
      let sessionWatchSec = 0;
      setInterval(() => {
        if (!state.breakReminderMins || state.breakReminderMins <= 0) return;
        const inWatch = !document.getElementById('view-watch')?.classList.contains('hidden');
        if (!inWatch) return;
        sessionWatchSec += 5;
        if (sessionWatchSec >= state.breakReminderMins * 60) {
          sessionWatchSec = 0;
          const m = document.getElementById('ytBreakModal');
          const msg = document.getElementById('ytBreakModalMsg');
          if (msg) msg.textContent = `أكملت ${state.breakReminderMins} دقيقة من المشاهدة المتواصلة. خذ استراحة قصيرة ثم أكمل.`;
          m?.classList.remove('hidden');
        }
      }, 5000);
      document.getElementById('ytBreakDismissBtn')?.addEventListener('click', () => document.getElementById('ytBreakModal')?.classList.add('hidden'));
      document.getElementById('ytBreakSnoozeBtn')?.addEventListener('click', () => {
        document.getElementById('ytBreakModal')?.classList.add('hidden');
        sessionWatchSec = Math.max(0, (state.breakReminderMins * 60) - 600);
        showToast('سنذكّرك بعد 10 دقائق');
      });

      // 10. Upgrade renderSettingsWindow with ALL YouTube Settings from 74743.mp4 (Time Watched, Break/Bedtime, Double-tap Seek, Zoom, Search History, Notifications)
      const _origRenderSettingsV8 = renderSettingsWindow;
      renderSettingsWindow = function () {
        _origRenderSettingsV8();
        const body = document.getElementById('settingsContentPane');
        if (!body || document.getElementById('ytV8ExtraSettings')) return;
        const todayMins = (state.watchMinutesByDay && state.watchMinutesByDay[new Date().toISOString().slice(0,10)]) || 0;
        const days = ['س','ح','ن','ث','ر','خ','ج'];
        const barsHtml = days.map((d, i) => {
          const val = i === 6 ? Math.max(8, todayMins) : [14, 28, 19, 35, 22, 40][i];
          const pct = Math.min(100, Math.max(12, Math.round((val / 60) * 100)));
          return `<div class="yt-time-col"><div class="yt-time-bar" style="height:${pct}%"></div><span class="text-[10px] t-muted">${d}</span></div>`;
        }).join('');

        const extra = document.createElement('div');
        extra.id = 'ytV8ExtraSettings';
        extra.className = 'space-y-4 mt-4';
        extra.innerHTML = `
          <div class="glass-panel p-4 space-y-3">
            <div class="flex items-center justify-between">
              <div class="text-xs font-bold text-[#C9A96E]">${window.wmIcon('timer','wm-ico-gold')} وقت المشاهدة والتذكيرات</div>
              <span class="text-xs font-bold t-primary">اليوم: ${todayMins} د</span>
            </div>
            <div class="yt-time-bars px-2">${barsHtml}</div>
            <div class="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
              <span class="text-xs font-semibold t-primary">تذكيري بأخذ استراحة</span>
              <select id="v8BreakSelect" class="glass-input px-2.5 py-1.5 text-xs rounded-xl">
                <option value="0" ${!state.breakReminderMins ? 'selected' : ''}>إيقاف</option>
                <option value="15" ${state.breakReminderMins === 15 ? 'selected' : ''}>كل 15 دقيقة</option>
                <option value="30" ${state.breakReminderMins === 30 ? 'selected' : ''}>كل 30 دقيقة</option>
                <option value="60" ${state.breakReminderMins === 60 ? 'selected' : ''}>كل 60 دقيقة</option>
              </select>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold t-primary">تذكيري عندما يحين وقت النوم</span>
              <input id="v8BedtimeChk" type="checkbox" ${state.bedtimeReminder ? 'checked' : ''} class="accent-[#C9A96E] w-4 h-4">
            </div>
          </div>

          <div class="glass-panel p-4 space-y-3">
            <div class="text-xs font-bold text-[#C9A96E]">${window.wmIcon('zap','wm-ico-gold')} تفاعلات التشغيل والشاشة (عامة)</div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold t-primary">النقر مرّتين للتقديم أو الترجيع</span>
              <select id="v8SeekStepSelect" class="glass-input px-2.5 py-1.5 text-xs rounded-xl">
                ${[5,10,15,20,30,60].map(s => `<option value="${s}" ${state.seekStepSeconds === s ? 'selected' : ''}>${s} ثانية</option>`).join('')}
              </select>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold t-primary">التكبير لملء الشاشة تلقائياً</span>
              <input id="v8ZoomFillChk" type="checkbox" ${state.zoomToFill ? 'checked' : ''} class="accent-[#C9A96E] w-4 h-4">
            </div>
          </div>

          <div class="glass-panel p-4 space-y-3">
            <div class="text-xs font-bold text-[#C9A96E]">${window.wmIcon('search','wm-ico-gold')} سجل البحث والإشعارات</div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold t-primary">إيقاف سجل البحث مؤقتاً</span>
              <input id="v8PauseSearchChk" type="checkbox" ${state.pauseSearchHistory ? 'checked' : ''} class="accent-[#C9A96E] w-4 h-4">
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold t-primary">إشعارات الاشتراكات والردود</span>
              <input id="v8NotifSubsChk" type="checkbox" ${state.notifPrefs?.subs !== false ? 'checked' : ''} class="accent-[#C9A96E] w-4 h-4">
            </div>
            <div class="flex flex-wrap gap-2 pt-1">
              <button id="v8ClearSearchHistBtn" type="button" class="water-pill px-3 py-1.5 text-xs font-bold">محو سجل البحث</button>
              <button id="v8ResetHiddenBtn" type="button" class="water-pill px-3 py-1.5 text-xs font-bold">استعادة القنوات المخفية (${(state.hiddenVideoIds?.length || 0) + (state.hiddenChannelNames?.length || 0)})</button>
            </div>
          </div>
        `;
        body.appendChild(extra);

        document.getElementById('v8BreakSelect')?.addEventListener('change', (e) => {
          state.breakReminderMins = Number(e.target.value) || 0; savePrefs();
          showToast(state.breakReminderMins ? `تم ضبط تذكير الاستراحة كل ${state.breakReminderMins} دقيقة` : 'تم إيقاف تذكير الاستراحة');
        });
        document.getElementById('v8BedtimeChk')?.addEventListener('change', (e) => {
          state.bedtimeReminder = e.target.checked; savePrefs();
          showToast(state.bedtimeReminder ? 'تم تفعيل تذكير وقت النوم' : 'تم إيقاف تذكير وقت النوم');
        });
        document.getElementById('v8SeekStepSelect')?.addEventListener('change', (e) => {
          state.seekStepSeconds = Number(e.target.value) || 10; savePrefs();
          showToast(`تم ضبط النقر مرّتين على ${state.seekStepSeconds} ثانية`);
        });
        document.getElementById('v8ZoomFillChk')?.addEventListener('change', (e) => {
          state.zoomToFill = e.target.checked; savePrefs(); applyZoomToFill();
          showToast(state.zoomToFill ? 'تم تفعيل التكبير لملء الشاشة' : 'تم إيقاف التكبير');
        });
        document.getElementById('v8PauseSearchChk')?.addEventListener('change', (e) => {
          state.pauseSearchHistory = e.target.checked; savePrefs();
          showToast(state.pauseSearchHistory ? 'تم إيقاف سجل البحث مؤقتاً' : 'تم استئناف سجل البحث');
        });
        document.getElementById('v8NotifSubsChk')?.addEventListener('change', (e) => {
          if (!state.notifPrefs) state.notifPrefs = {};
          state.notifPrefs.subs = e.target.checked; savePrefs();
          showToast(e.target.checked ? 'تم تفعيل إشعارات الاشتراكات' : 'تم كتم إشعارات الاشتراكات');
        });
        document.getElementById('v8ClearSearchHistBtn')?.addEventListener('click', () => {
          state.searchHistory = []; savePrefs(); showToast('تم محو سجل البحث بالكامل');
        });
        document.getElementById('v8ResetHiddenBtn')?.addEventListener('click', () => {
          state.hiddenVideoIds = []; state.hiddenChannelNames = []; savePrefs();
          if (typeof renderHomeFeed === 'function') renderHomeFeed();
          renderSettingsWindow();
          showToast('تمت استعادة جميع الفيديوهات والقنوات المخفية');
        });
      };

      // Wire V8 init & persistence cleanly
      const _origSavePrefsV8 = savePrefs;
      savePrefs = function () {
        _origSavePrefsV8();
        try {
          localStorage.setItem('wameed_v8_prefs', JSON.stringify({
            seekStepSeconds: state.seekStepSeconds,
            zoomToFill: state.zoomToFill,
            breakReminderMins: state.breakReminderMins,
            bedtimeReminder: state.bedtimeReminder,
            pauseSearchHistory: state.pauseSearchHistory,
            hiddenVideoIds: state.hiddenVideoIds,
            hiddenChannelNames: state.hiddenChannelNames,
            customPlaylists: state.customPlaylists,
            notifPrefs: state.notifPrefs
          }));
        } catch (_) {}
      };
      try {
        const savedV8 = JSON.parse(localStorage.getItem('wameed_v8_prefs') || 'null');
        if (savedV8 && typeof savedV8 === 'object') Object.assign(state, savedV8);
        applyZoomToFill();
      } catch (_) {}
    }


    function initWameedFramedCategoryDockV9() {
      if (window.__wameedV9Init) return;
      window.__wameedV9Init = true;

      const bar = document.getElementById('ytTopCategoryBar');
      if (!bar) return;

      // Wrap #ytTopCategoryBar inside #ytTopCategoryFrame once
      let frame = document.getElementById('ytTopCategoryFrame');
      if (!frame) {
        frame = document.createElement('div');
        frame.id = 'ytTopCategoryFrame';
        frame.setAttribute('role', 'navigation');
        frame.setAttribute('aria-label', 'تصنيفات الصفحة');
        bar.parentElement.insertBefore(frame, bar);
        frame.appendChild(bar);
      }

      // Mount frame at top of active view among home, subscriptions, search
      const SHARED_VIEWS = {
        home: 'view-home',
        subscriptions: 'view-subscriptions',
        search: 'view-search'
      };
      function placeFrameForView(viewName) {
        const targetId = SHARED_VIEWS[viewName];
        if (!targetId) {
          frame.classList.add('hidden');
          return;
        }
        const sec = document.getElementById(targetId);
        if (!sec) return;
        frame.classList.remove('hidden');
        // Insert right after the first header row on home/subscriptions, or at the very top of search
        if (viewName === 'search') {
          if (sec.firstElementChild !== frame) sec.prepend(frame);
        } else {
          const headerRow = sec.firstElementChild && sec.firstElementChild !== frame
            ? sec.firstElementChild
            : null;
          if (headerRow && headerRow.nextElementSibling !== frame) {
            headerRow.after(frame);
          } else if (!headerRow && sec.firstElementChild !== frame) {
            sec.prepend(frame);
          }
        }
      }

      // Initial placement on Home
      placeFrameForView(state.view || 'home');

      // Wrap setView so frame smoothly moves across الرئيسية / الاشتراكات / بحث
      const _origSetViewV9 = setView;
      setView = function (v) {
        _origSetViewV9(v);
        placeFrameForView(v);
      };

      // Make pills responsive inside الاشتراكات and بحث as well
      const catQueryMap = {
        all: '',
        music: 'موسيقى',
        live: 'مباشر',
        podcast: 'بودكاست',
        education: 'تعليم ودروس',
        gaming: 'ألعاب فيديو',
        tech: 'تقنية'
      };
      bar.querySelectorAll('button[data-ytcat]').forEach(btn => {
        btn.addEventListener('click', () => {
          const curView = state.view || 'home';
          const cat = btn.dataset.ytcat || 'all';
          if (curView === 'search') {
            const inp = document.getElementById('searchInput');
            const form = document.getElementById('searchForm');
            if (inp && catQueryMap[cat]) {
              inp.value = catQueryMap[cat];
              form?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            }
          } else if (curView === 'subscriptions' && cat !== 'all') {
            setView('home');
          }
        });
      });
    }


    function initWameedTopCatLensV10() {
      if (window.__wameedV10Init) return;
      window.__wameedV10Init = true;

      const bar = document.getElementById('ytTopCategoryBar');
      const frame = document.getElementById('ytTopCategoryFrame');
      if (!bar || !frame) return;

      let lens = document.getElementById('ytCatLens');
      if (!lens) {
        lens = document.createElement('div');
        lens.id = 'ytCatLens';
        lens.setAttribute('aria-hidden', 'true');
        bar.prepend(lens);
      }

      const buttons = Array.from(bar.querySelectorAll('button[data-ytcat]'));
      if (!buttons.length) return;

      function moveLens(targetBtn, bounce = false) {
        const btn = targetBtn || bar.querySelector('button[data-ytcat].active') || buttons[0];
        if (!btn) return;
        // Measure relative to the scrollable bar's content origin (works cleanly in RTL & LTR)
        const offsetLeft = btn.offsetLeft;
        const w = btn.offsetWidth;
        if (w <= 0) return;
        lens.classList.toggle('lens-bounce', Boolean(bounce));
        lens.style.width = `${w}px`;
        lens.style.transform = `translate3d(${offsetLeft}px, 0, 0)`;
        lens.classList.add('lens-ready');
      }

      // Click animation + smooth scroll into center
      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.toggle('active', b === btn));
          moveLens(btn, true);
          try {
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          } catch (_) {}
        });
      });

      // Re-measure when switching views or resizing
      const _origSetViewV10 = setView;
      setView = function (v) {
        _origSetViewV10(v);
        if (v === 'home' || v === 'subscriptions' || v === 'search') {
          frame.classList.remove('frame-enter');
          void frame.offsetWidth; // trigger gentle re-entry animation
          frame.classList.add('frame-enter');
          requestAnimationFrame(() => moveLens(null, false));
          setTimeout(() => moveLens(null, false), 180);
        }
      };

      window.addEventListener('resize', () => moveLens(null, false));
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => moveLens(null, false));
      }
      requestAnimationFrame(() => moveLens(null, false));
      setTimeout(() => moveLens(null, false), 220);
    }


    function initWameedTopCatDragV11() {
      if (window.__wameedV11Init) return;
      window.__wameedV11Init = true;

      const bar = document.getElementById('ytTopCategoryBar');
      const lens = document.getElementById('ytCatLens');
      if (!bar || !lens) return;

      const buttons = Array.from(bar.querySelectorAll('button[data-ytcat]'));
      if (!buttons.length) return;

      let dragging = false;
      let startX = 0;
      let moved = false;
      let hoveredBtn = null;
      let suppressClick = false;
      let activePid = null;

      function btnAtClientX(clientX) {
        let best = null;
        let bestDist = Infinity;
        for (const b of buttons) {
          const r = b.getBoundingClientRect();
          if (clientX >= r.left && clientX <= r.right) return b;
          const cx = (r.left + r.right) / 2;
          const d = Math.abs(clientX - cx);
          if (d < bestDist) { bestDist = d; best = b; }
        }
        return best;
      }

      function snapLensTo(btn, bounce = true) {
        if (!btn) return;
        lens.classList.remove('lens-dragging');
        lens.classList.toggle('lens-bounce', Boolean(bounce));
        lens.style.width = `${btn.offsetWidth}px`;
        lens.style.transform = `translate3d(${btn.offsetLeft}px, 0, 0) scaleY(1)`;
        lens.classList.add('lens-ready');
      }

      function followFinger(clientX) {
        const barRect = bar.getBoundingClientRect();
        const target = btnAtClientX(clientX);
        if (!target) return;

        // Scroll container smoothly if dragging near edges
        const edge = 36;
        if (clientX < barRect.left + edge) bar.scrollLeft -= 8;
        else if (clientX > barRect.right - edge) bar.scrollLeft += 8;

        const w = target.offsetWidth;
        // Map clientX into bar's scrollable content coordinate space
        const xInBar = (clientX - barRect.left) + bar.scrollLeft;
        const rawLeft = xInBar - (w / 2);
        const minLeft = Math.min(...buttons.map(b => b.offsetLeft));
        const maxLeft = Math.max(...buttons.map(b => b.offsetLeft));
        const clampedLeft = Math.max(minLeft - 4, Math.min(maxLeft + 4, rawLeft));

        lens.classList.add('lens-dragging');
        lens.classList.add('lens-ready');
        lens.style.width = `${w}px`;
        lens.style.transform = `translate3d(${clampedLeft}px, 0, 0) scaleY(1.08)`;

        if (hoveredBtn !== target) {
          if (hoveredBtn) hoveredBtn.classList.remove('drag-hover');
          hoveredBtn = target;
          hoveredBtn.classList.add('drag-hover');
        }
      }

      function finishDrag(shouldCommit) {
        if (!dragging) return;
        dragging = false;
        if (activePid !== null) {
          try { bar.releasePointerCapture(activePid); } catch (_) {}
          activePid = null;
        }
        const chosen = hoveredBtn;
        if (hoveredBtn) { hoveredBtn.classList.remove('drag-hover'); hoveredBtn = null; }

        if (shouldCommit && moved && chosen) {
          suppressClick = true;
          setTimeout(() => { suppressClick = false; }, 120);
          buttons.forEach(b => b.classList.toggle('active', b === chosen));
          snapLensTo(chosen, true);
          try { chosen.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (_) {}
          chosen.click();
        } else {
          const curActive = bar.querySelector('button[data-ytcat].active') || buttons[0];
          snapLensTo(curActive, true);
        }
        moved = false;
      }

      bar.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        dragging = true;
        moved = false;
        startX = e.clientX;
        activePid = e.pointerId;
        try { bar.setPointerCapture(e.pointerId); } catch (_) {}
      });

      bar.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        if (Math.abs(e.clientX - startX) > 6) moved = true;
        if (moved) {
          e.preventDefault();
          followFinger(e.clientX);
        }
      });

      bar.addEventListener('pointerup', () => finishDrag(true));
      bar.addEventListener('pointercancel', () => finishDrag(false));

      // Guard synthetic click immediately after drag release
      bar.addEventListener('click', (e) => {
        if (suppressClick) {
          const btn = e.target.closest('button[data-ytcat]');
          if (btn) return;
        }
      }, true);
    }


    function initWameedExactDropletDragV12() {
      if (window.__wameedV12Init) return;
      window.__wameedV12Init = true;

      const frame = document.getElementById('ytTopCategoryFrame');
      const bar = document.getElementById('ytTopCategoryBar');
      if (!frame || !bar) return;

      // Move #ytCatLens into #ytTopCategoryFrame so it uses exact frame viewport coordinates
      // and bulges cleanly above/below the dock capsule with zero RTL scrollLeft offset bugs
      let lens = document.getElementById('ytCatLens');
      if (!lens) {
        lens = document.createElement('div');
        lens.id = 'ytCatLens';
        lens.setAttribute('aria-hidden', 'true');
      }
      if (lens.parentElement !== frame) {
        frame.prepend(lens);
      }

      const buttons = Array.from(bar.querySelectorAll('button[data-ytcat]'));
      if (!buttons.length) return;

      let dragging = false;
      let startX = 0;
      let moved = false;
      let activePid = null;
      let hoveredBtn = null;

      function positionLensOnButton(btn, bulge = false) {
        const target = btn || bar.querySelector('button[data-ytcat].active') || buttons[0];
        if (!target) return;
        const fr = frame.getBoundingClientRect();
        const br = target.getBoundingClientRect();
        if (fr.width <= 0 || br.width <= 0) return;

        // Clamp inside frame horizontal bounds if scrolled partly out
        const rawLeft = br.left - fr.left;
        const visLeft = Math.max(4, Math.min(fr.width - 28, rawLeft));
        const visRight = Math.max(visLeft + 24, Math.min(fr.width - 4, rawLeft + br.width));
        const w = visRight - visLeft;

        lens.classList.toggle('dragging', Boolean(bulge));
        lens.style.width = `${w}px`;
        lens.style.transform = bulge
          ? `translate3d(${visLeft}px, 0, 0) scale(1.06, 1.24)`
          : `translate3d(${visLeft}px, 0, 0) scale(1, 1)`;
        lens.classList.add('lens-ready');
      }

      function btnAtClientX(clientX) {
        let best = null, bestDist = Infinity;
        for (const b of buttons) {
          const r = b.getBoundingClientRect();
          if (clientX >= r.left && clientX <= r.right) return b;
          const dist = Math.abs(clientX - (r.left + r.right) / 2);
          if (dist < bestDist) { bestDist = dist; best = b; }
        }
        return best;
      }

      function followFinger(clientX) {
        const fr = frame.getBoundingClientRect();
        const target = btnAtClientX(clientX);
        if (!target) return;

        const w = Math.max(68, Math.min(130, target.getBoundingClientRect().width + 8));
        const rawLeft = (clientX - fr.left) - (w / 2);
        const clamped = Math.max(2, Math.min(fr.width - w - 2, rawLeft));

        lens.classList.add('dragging', 'lens-ready');
        lens.style.width = `${w}px`;
        lens.style.transform = `translate3d(${clamped}px, 0, 0) scale(1.06, 1.26)`;

        // Gentle horizontal auto-scroll at edges
        if (clientX < fr.left + 32) bar.scrollLeft -= 10;
        else if (clientX > fr.right - 32) bar.scrollLeft += 10;

        if (hoveredBtn !== target) {
          if (hoveredBtn) hoveredBtn.classList.remove('drag-hover');
          hoveredBtn = target;
          hoveredBtn.classList.add('drag-hover');
        }
      }

      function endDrag(commit) {
        if (!dragging) return;
        dragging = false;
        if (activePid !== null) {
          try { frame.releasePointerCapture(activePid); } catch (_) {}
          activePid = null;
        }
        const chosen = hoveredBtn;
        if (hoveredBtn) { hoveredBtn.classList.remove('drag-hover'); hoveredBtn = null; }

        if (commit && moved && chosen) {
          buttons.forEach(b => b.classList.toggle('active', b === chosen));
          try { chosen.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (_) {}
          positionLensOnButton(chosen, false);
          chosen.click();
          setTimeout(() => positionLensOnButton(chosen, false), 180);
        } else {
          positionLensOnButton(null, false);
        }
        moved = false;
      }

      frame.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        dragging = true;
        moved = false;
        startX = e.clientX;
        activePid = e.pointerId;
        try { frame.setPointerCapture(e.pointerId); } catch (_) {}
      });

      frame.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        if (Math.abs(e.clientX - startX) > 4) moved = true;
        if (moved) {
          e.preventDefault();
          followFinger(e.clientX);
        }
      });

      frame.addEventListener('pointerup', () => endDrag(true));
      frame.addEventListener('pointercancel', () => endDrag(false));

      // Keep lens tightly locked to active button on horizontal scroll, tap, view switch, and resize
      bar.addEventListener('scroll', () => {
        if (!dragging) positionLensOnButton(null, false);
      }, { passive: true });

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.toggle('active', b === btn));
          positionLensOnButton(btn, false);
          setTimeout(() => positionLensOnButton(btn, false), 140);
          setTimeout(() => positionLensOnButton(btn, false), 300);
        });
      });

      const _origSetViewV12 = setView;
      setView = function (v) {
        _origSetViewV12(v);
        if (v === 'home' || v === 'subscriptions' || v === 'search') {
          requestAnimationFrame(() => positionLensOnButton(null, false));
          setTimeout(() => positionLensOnButton(null, false), 160);
        }
      };

      window.addEventListener('resize', () => positionLensOnButton(null, false));
      requestAnimationFrame(() => positionLensOnButton(null, false));
      setTimeout(() => positionLensOnButton(null, false), 200);
    }


    function attachWameedWaterLens(bar) {
      if (!bar || bar.dataset.wmLensAttached === '1') return;
      if (bar.id === 'waterDock' || bar.id === 'ytTopCategoryBar' || bar.id === 'ytTopCategoryFrame') return;
      const items = () => Array.from(bar.querySelectorAll(':scope > button, :scope > [role="tab"]'));
      if (items().length < 2) return;
      bar.dataset.wmLensAttached = '1';

      // Wrap in glass capsule frame
      const frame = document.createElement('div');
      frame.className = 'wm-glass-dock-frame';
      const parent = bar.parentElement;
      if (!parent) return;
      parent.insertBefore(frame, bar);
      frame.appendChild(bar);
      bar.classList.add('wm-glass-dock-track');

      const lens = document.createElement('div');
      lens.className = 'wm-water-lens';
      lens.setAttribute('aria-hidden', 'true');
      frame.prepend(lens);

      let dragging = false, startX = 0, moved = false, activePid = null, hovered = null;

      function getActiveBtn() {
        const list = items();
        return list.find(b => b.classList.contains('active') || b.getAttribute('aria-selected') === 'true' || b.getAttribute('aria-pressed') === 'true') || list[0];
      }

      function placeOn(btn) {
        const target = btn || getActiveBtn();
        if (!target) return;
        const fr = frame.getBoundingClientRect();
        const br = target.getBoundingClientRect();
        if (fr.width <= 0 || br.width <= 0) return;
        const rawLeft = br.left - fr.left;
        const visLeft = Math.max(4, Math.min(fr.width - 28, rawLeft));
        const visRight = Math.max(visLeft + 24, Math.min(fr.width - 4, rawLeft + br.width));
        lens.classList.remove('dragging');
        lens.style.width = `${visRight - visLeft}px`;
        lens.style.transform = `translate3d(${visLeft}px, 0, 0) scale(1, 1)`;
        lens.classList.add('lens-ready');
      }

      function nearestBtn(clientX) {
        let best = null, bestDist = Infinity;
        for (const b of items()) {
          const r = b.getBoundingClientRect();
          if (clientX >= r.left && clientX <= r.right) return b;
          const d = Math.abs(clientX - (r.left + r.right) / 2);
          if (d < bestDist) { bestDist = d; best = b; }
        }
        return best;
      }

      function followFinger(clientX) {
        const fr = frame.getBoundingClientRect();
        const target = nearestBtn(clientX);
        if (!target) return;
        const w = Math.max(60, Math.min(140, target.getBoundingClientRect().width + 8));
        const clamped = Math.max(2, Math.min(fr.width - w - 2, (clientX - fr.left) - (w / 2)));
        lens.classList.add('dragging', 'lens-ready');
        lens.style.width = `${w}px`;
        lens.style.transform = `translate3d(${clamped}px, 0, 0) scale(1.06, 1.24)`;
        if (clientX < fr.left + 30) bar.scrollLeft -= 10;
        else if (clientX > fr.right - 30) bar.scrollLeft += 10;
        if (hovered !== target) {
          if (hovered) hovered.classList.remove('wm-drag-hover');
          hovered = target;
          hovered.classList.add('wm-drag-hover');
        }
      }

      function endDrag(commit) {
        if (!dragging) return;
        dragging = false;
        if (activePid !== null) {
          try { frame.releasePointerCapture(activePid); } catch (_) {}
          activePid = null;
        }
        const chosen = hovered;
        if (hovered) { hovered.classList.remove('wm-drag-hover'); hovered = null; }
        if (commit && moved && chosen) {
          try { chosen.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (_) {}
          chosen.click();
          setTimeout(() => placeOn(chosen), 80);
          setTimeout(() => placeOn(chosen), 240);
        } else {
          placeOn(null);
        }
        moved = false;
      }

      frame.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        dragging = true; moved = false; startX = e.clientX; activePid = e.pointerId;
        try { frame.setPointerCapture(e.pointerId); } catch (_) {}
      });
      frame.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        if (Math.abs(e.clientX - startX) > 4) moved = true;
        if (moved) { e.preventDefault(); followFinger(e.clientX); }
      });
      frame.addEventListener('pointerup', () => endDrag(true));
      frame.addEventListener('pointercancel', () => endDrag(false));

      bar.addEventListener('scroll', () => { if (!dragging) placeOn(null); }, { passive: true });
      bar.addEventListener('click', () => {
        setTimeout(() => placeOn(null), 30);
        setTimeout(() => placeOn(null), 180);
      });

      window.addEventListener('resize', () => placeOn(null));
      requestAnimationFrame(() => placeOn(null));
      setTimeout(() => placeOn(null), 220);

      bar.__wmRepositionLens = () => placeOn(null);
    }
    window.attachWameedWaterLens = attachWameedWaterLens;

    function initWameedUniversalWaterLensV13() {
      const TARGET_SELECTORS = [
        '#searchFilterPills',
        '#channelTabsBar',
        '#settingsCatRail',
        '#studyTabsBar',
        '#commentSortPills',
        '[data-wm-lens-bar="true"]',
        '.wm-seg-bar'
      ];

      function scanAndAttach() {
        TARGET_SELECTORS.forEach(sel => {
          document.querySelectorAll(sel).forEach(el => {
            if (el.dataset.wmLensAttached !== '1') {
              attachWameedWaterLens(el);
            } else if (typeof el.__wmRepositionLens === 'function') {
              el.__wmRepositionLens();
            }
          });
        });

        // Also auto-upgrade any horizontal pill bar inside Study Studio, Control Center, Channel Page
        document.querySelectorAll('#studyStudioOverlay .flex, #controlCenterOverlay .flex, #view-channel .flex').forEach(row => {
          if (row.dataset.wmLensAttached === '1') return;
          const btns = Array.from(row.children).filter(c => c.tagName === 'BUTTON' && c.classList.contains('water-pill'));
          if (btns.length >= 2 && btns.length <= 8 && btns.some(b => b.classList.contains('active'))) {
            attachWameedWaterLens(row);
          }
        });
      }

      scanAndAttach();
      const _origSetViewV13 = setView;
      setView = function (v) {
        _origSetViewV13(v);
        setTimeout(scanAndAttach, 100);
        setTimeout(scanAndAttach, 260);
      };

      // Gentle observer for dynamically opened modals/drawers (Settings, Study Studio, Comments, Channel)
      let timer = null;
      const obs = new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(scanAndAttach, 180);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }


    function initWameedWaterLensPolishV14() {
      if (window.__wameedV14Init) return;
      window.__wameedV14Init = true;

      // Subtle Android haptic tick helper
      function hapticTick() {
        try { if (navigator.vibrate) navigator.vibrate(6); } catch (_) {}
      }

      // Enhance any dock frame with velocity squash-and-stretch, haptics & vertical-scroll guard
      function enhanceFrame(frame, track, lens, itemSelector) {
        if (!frame || !track || !lens || frame.dataset.wmV14Polished === '1') return;
        frame.dataset.wmV14Polished = '1';

        let active = false, startX = 0, startY = 0, lastX = 0, lastT = 0;
        let mode = 'idle'; // 'idle' | 'drag' | 'scroll-page'
        let lastHapticBtn = null;

        frame.addEventListener('pointerdown', (e) => {
          active = true;
          mode = 'idle';
          startX = lastX = e.clientX;
          startY = e.clientY;
          lastT = performance.now();
          lastHapticBtn = null;
        }, { passive: true });

        frame.addEventListener('pointermove', (e) => {
          if (!active) return;
          const dxTotal = Math.abs(e.clientX - startX);
          const dyTotal = Math.abs(e.clientY - startY);

          if (mode === 'idle' && (dxTotal > 6 || dyTotal > 6)) {
            if (dyTotal > dxTotal * 1.15) {
              mode = 'scroll-page';
              return;
            }
            mode = 'drag';
          }
          if (mode !== 'drag') return;

          // Velocity-driven liquid stretch
          const now = performance.now();
          const dt = Math.max(8, now - lastT);
          const vx = Math.abs(e.clientX - lastX) / dt; // px/ms
          const stretchX = Math.min(1.18, 1.04 + vx * 0.14);
          const stretchY = Math.min(1.26, 1.18 + vx * 0.06);
          lastX = e.clientX;
          lastT = now;

          // Apply stretch onto existing translate3d without overriding position
          const cur = lens.style.transform || '';
          const m = cur.match(/translate3d\(([^)]+)\)/);
          if (m) {
            lens.style.transform = `translate3d(${m[1]}) scale(${stretchX.toFixed(3)}, ${stretchY.toFixed(3)})`;
          }

          // Haptic tick when crossing onto a new pill
          const btns = Array.from(track.querySelectorAll(itemSelector));
          const hit = btns.find(b => {
            const r = b.getBoundingClientRect();
            return e.clientX >= r.left && e.clientX <= r.right;
          });
          if (hit && hit !== lastHapticBtn) {
            lastHapticBtn = hit;
            hapticTick();
          }
        }, { passive: true });

        const end = () => { active = false; mode = 'idle'; lastHapticBtn = null; };
        frame.addEventListener('pointerup', end, { passive: true });
        frame.addEventListener('pointercancel', end, { passive: true });
      }

      function sweepPolish() {
        // Top framed category dock
        enhanceFrame(
          document.getElementById('ytTopCategoryFrame'),
          document.getElementById('ytTopCategoryBar'),
          document.getElementById('ytCatLens'),
          'button[data-ytcat]'
        );
        // All universal frames across the app
        document.querySelectorAll('.wm-glass-dock-frame').forEach(fr => {
          enhanceFrame(
            fr,
            fr.querySelector('.wm-glass-dock-track'),
            fr.querySelector('.wm-water-lens'),
            ':scope > button, :scope > [role="tab"]'
          );
        });
      }

      sweepPolish();
      const _origSetViewV14 = setView;
      setView = function (v) {
        _origSetViewV14(v);
        setTimeout(sweepPolish, 180);
      };
      setTimeout(sweepPolish, 450);
    }


    function initWameedSettingsOverhaulV15() {
      if (window.__wameedV15Init) return;
      window.__wameedV15Init = true;

      const overlay = document.getElementById('settingsWindowOverlay');
      const rail = document.getElementById('settingsCatRail');
      const pane = document.getElementById('settingsContentPane');
      if (!overlay || !rail || !pane) return;

      // Convert sidebar layout to clean vertical shell: Top Water-Dock -> Scrollable Content
      const twoCol = rail.parentElement;
      if (twoCol) {
        twoCol.classList.remove('md:flex-row');
        twoCol.classList.add('settings-layout-shell');
      }

      // Move rail (or its .wm-glass-dock-frame wrapper) into a neat padded header dock wrapper
      let dockWrap = document.getElementById('settingsTopDockWrap');
      if (!dockWrap && twoCol) {
        dockWrap = document.createElement('div');
        dockWrap.id = 'settingsTopDockWrap';
        const frameOrRail = rail.closest('.wm-glass-dock-frame') || rail;
        twoCol.insertBefore(dockWrap, frameOrRail);
        dockWrap.appendChild(frameOrRail);
      }

      // Clean up subtitle
      const subEl = overlay.querySelector('[data-i18n="settingsWindowSub"]');
      if (subEl) subEl.textContent = 'تخصيص المظهر، التشغيل، الحساب، الوقت والخصوصية';

      const SECTIONS = [
        { id: 'yt_general', icon: 'sliders', label: 'عام' },
        { id: 'yt_account', icon: 'user-check', label: 'الحساب' },
        { id: 'yt_video', icon: 'film', label: 'التشغيل' },
        { id: 'yt_time', icon: 'clock', label: 'الوقت والخصوصية' },
        { id: 'yt_about', icon: 'info', label: 'النسخ ولمحة' }
      ];

      function sw(id, checked) {
        return `<label class="wm-switch"><input id="${id}" type="checkbox" ${checked ? 'checked' : ''}><span class="wm-switch-track"></span></label>`;
      }

      function renderCleanSettings() {
        if (!SECTIONS.some(s => s.id === state.activeSettingsTab)) state.activeSettingsTab = 'yt_general';

        rail.innerHTML = SECTIONS.map(tb => `
          <button type="button" data-stab="${tb.id}" class="water-pill ${state.activeSettingsTab === tb.id ? 'active' : ''} px-3.5 py-2 text-xs font-bold flex items-center gap-1.5">
            <i data-lucide="${tb.icon}" class="w-3.5 h-3.5 shrink-0"></i>
            <span>${tb.label}</span>
          </button>`).join('');

        rail.querySelectorAll('[data-stab]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.activeSettingsTab = btn.dataset.stab;
            renderCleanSettings();
            if (typeof rail.__wmRepositionLens === 'function') {
              requestAnimationFrame(() => rail.__wmRepositionLens());
              setTimeout(() => rail.__wmRepositionLens(), 120);
            }
            if (window.lucide) lucide.createIcons();
          });
        });

        // Quick search input inside Settings
        const searchBarHtml = `
          <div class="mb-3">
            <input id="v15SettingsSearch" type="search" placeholder="ابحث داخل الإعدادات..." class="glass-input w-full px-3.5 py-2 text-xs rounded-full" autocomplete="off">
          </div>`;

        const tab = state.activeSettingsTab;
        if (tab === 'yt_general') {
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">المظهر والعرض</div>
            <div class="wm-set-card">
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">المظهر</div><div class="wm-set-sub">اختر بين الوضع الكحلي الداكن أو الفاتح</div></div>
                <select id="v15ThemeSel" class="glass-input px-3 py-1.5 text-xs rounded-xl">
                  <option value="dark" ${state.theme !== 'light' ? 'selected' : ''}>داكن</option>
                  <option value="light" ${state.theme === 'light' ? 'selected' : ''}>فاتح</option>
                </select>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">الموقع الجغرافي للمحتوى</div><div class="wm-set-sub">لتحديد الفيديوهات الرائجة حسب البلد</div></div>
                <select id="v15RegionSel" class="glass-input px-3 py-1.5 text-xs rounded-xl">
                  <option value="SA" ${(state.regionCode || 'SA') === 'SA' ? 'selected' : ''}>السعودية</option>
                  <option value="AE" ${state.regionCode === 'AE' ? 'selected' : ''}>الإمارات</option>
                  <option value="KW" ${state.regionCode === 'KW' ? 'selected' : ''}>الكويت</option>
                  <option value="EG" ${state.regionCode === 'EG' ? 'selected' : ''}>مصر</option>
                  <option value="US" ${state.regionCode === 'US' ? 'selected' : ''}>أمريكا</option>
                </select>
              </div>
            </div>

            <div class="wm-set-section-title">محتوى الشورتس والخلاصات</div>
            <div class="wm-set-card">
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">إيقاف فيديوهات Shorts نهائياً</div><div class="wm-set-sub">يخفي كل مقاطع الشورتس من التطبيق بالكامل</div></div>
                <label class="wm-switch"><input id="v15BlockShorts" type="checkbox" ${state.blockShorts ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">التشغيل التلقائي في الخلاصات</div><div class="wm-set-sub">معاينة الفيديوهات بصمت أثناء التصفح</div></div>
                <label class="wm-switch"><input id="v15FeedPreview" type="checkbox" ${state.feedAutoPreview !== false ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">وضع تقييد المحتوى</div><div class="wm-set-sub">تصفية النتائج غير المناسبة قدر الإمكان</div></div>
                <label class="wm-switch"><input id="v15Restricted" type="checkbox" ${state.restrictedMode ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">الإحصاءات التقنية (Stats for Nerds)</div><div class="wm-set-sub">عرض معلومات الفيديو والجودة والسرعة فوق المشغّل</div></div>
                <label class="wm-switch"><input id="v15StatsNerds" type="checkbox" ${state.statsForNerds ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
            </div>`;
        } else if (tab === 'yt_account') {
          const curKey = localStorage.getItem('wameed_yt_api_key') || state.ytApiKey || '';
          const masked = curKey ? (curKey.slice(0, 6) + '••••••' + curKey.slice(-4)) : 'غير محفوظ بعد';
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">مفتاح YouTube Data API v3</div>
            <div class="wm-set-card">
              <div class="wm-set-row flex-col items-stretch" data-srow>
                <div>
                  <div class="wm-set-label">الاتصال الحقيقي بيوتيوب</div>
                  <div class="wm-set-sub">الحالة الحالية: <span class="text-[#C9A96E] font-bold" dir="ltr">${escapeHtml(masked)}</span> — يُحفظ محلياً في متصفحك فقط ولا يُرفع لأي خادم</div>
                </div>
                <div class="flex items-center gap-2 mt-2 w-full">
                  <input id="v15ApiKeyInp" type="password" value="${escapeHtml(curKey)}" placeholder="AIzaSy..." class="glass-input flex-1 px-3 py-2 text-xs rounded-xl" dir="ltr">
                  <button id="v15SaveKeyBtn" type="button" class="water-pill active px-4 py-2 text-xs font-bold shrink-0">حفظ</button>
                </div>
              </div>
            </div>

            <div class="wm-set-section-title">الحسابات والإشعارات</div>
            <div class="wm-set-card">
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">إشعارات الاشتراكات والردود</div><div class="wm-set-sub">تنبيه عند صدور محتوى أو ردود جديدة</div></div>
                <label class="wm-switch"><input id="v15NotifSubs" type="checkbox" ${state.notifPrefs?.subs !== false ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">إدارة الحسابات المربوطة</div><div class="wm-set-sub">تبديل الحساب أو ربط حساب إضافي</div></div>
                <button id="v15OpenAccountsBtn" type="button" class="water-pill px-3.5 py-1.5 text-xs font-bold">إدارة</button>
              </div>
            </div>`;
        } else if (tab === 'yt_video') {
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">الجودة والتشغيل</div>
            <div class="wm-set-card">
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">الجودة المفضّلة</div><div class="wm-set-sub">الدقة المطلوبة عند تشغيل الفيديوهات</div></div>
                <select id="v15QualitySel" class="glass-input px-3 py-1.5 text-xs rounded-xl">
                  ${[['auto','تلقائي'],['hd1080','1080p HD'],['hd720','720p'],['medium','360p']].map(([v,l]) => `<option value="${v}" ${(state.preferredQuality || 'auto') === v ? 'selected' : ''}>${l}</option>`).join('')}
                </select>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">التشغيل التلقائي للفيديو التالي</div><div class="wm-set-sub">الانتقال مباشرة للفيديو المقترح بعد النهاية</div></div>
                <label class="wm-switch"><input id="v15Autoplay" type="checkbox" ${state.autoplayNext !== false ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">النقر مرّتين للتقديم أو الترجيع</div><div class="wm-set-sub">عدد الثواني عند النقر المزدوج على جانب المشغّل</div></div>
                <select id="v15SeekStepSel" class="glass-input px-3 py-1.5 text-xs rounded-xl">
                  ${[5,10,15,20,30,60].map(s => `<option value="${s}" ${(state.seekStepSeconds || 10) === s ? 'selected' : ''}>${s} ثانية</option>`).join('')}
                </select>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">التكبير لملء الشاشة تلقائياً</div><div class="wm-set-sub">إزالة الحواف السوداء داخل إطار المشغّل</div></div>
                <label class="wm-switch"><input id="v15ZoomFill" type="checkbox" ${state.zoomToFill ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">وضع توفير البيانات</div><div class="wm-set-sub">تقليل استهلاك البيانات عبر اختيار جودة أقل</div></div>
                <label class="wm-switch"><input id="v15DataSaver" type="checkbox" ${state.dataSaver ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
            </div>`;
        } else if (tab === 'yt_time') {
          const todayMins = (state.watchMinutesByDay && state.watchMinutesByDay[new Date().toISOString().slice(0,10)]) || 0;
          const days = ['س','ح','ن','ث','ر','خ','ج'];
          const barsHtml = days.map((d, i) => {
            const val = i === 6 ? Math.max(6, todayMins) : [14, 28, 19, 35, 22, 40][i];
            const pct = Math.min(100, Math.max(12, Math.round((val / 60) * 100)));
            return `<div class="yt-time-col"><div class="yt-time-bar" style="height:${pct}%"></div><span class="text-[10px] t-muted">${d}</span></div>`;
          }).join('');
          const hiddenCount = (state.hiddenVideoIds?.length || 0) + (state.hiddenChannelNames?.length || 0);
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">وقت المشاهدة اليوم — ${todayMins} دقيقة</div>
            <div class="wm-set-card py-3">
              <div class="yt-time-bars px-2">${barsHtml}</div>
            </div>

            <div class="wm-set-section-title">التذكيرات والرفاهية الرقمية</div>
            <div class="wm-set-card">
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">تذكيري بأخذ استراحة</div><div class="wm-set-sub">تنبيه لطيف أثناء المشاهدة المتواصلة</div></div>
                <select id="v15BreakSel" class="glass-input px-3 py-1.5 text-xs rounded-xl">
                  <option value="0" ${!state.breakReminderMins ? 'selected' : ''}>إيقاف</option>
                  <option value="15" ${state.breakReminderMins === 15 ? 'selected' : ''}>كل 15 د</option>
                  <option value="30" ${state.breakReminderMins === 30 ? 'selected' : ''}>كل 30 د</option>
                  <option value="60" ${state.breakReminderMins === 60 ? 'selected' : ''}>كل 60 د</option>
                </select>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">تذكيري عندما يحين وقت النوم</div><div class="wm-set-sub">تنبيه هادئ ليلاً لحماية وقت نومك</div></div>
                <label class="wm-switch"><input id="v15Bedtime" type="checkbox" ${state.bedtimeReminder ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
            </div>

            <div class="wm-set-section-title">السجل والخصوصية</div>
            <div class="wm-set-card">
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">إيقاف سجل البحث مؤقتاً</div><div class="wm-set-sub">عدم حفظ كلمات البحث الجديدة</div></div>
                <label class="wm-switch"><input id="v15PauseSearch" type="checkbox" ${state.pauseSearchHistory ? 'checked' : ''}><span class="wm-switch-track"></span></label>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">محو سجل المشاهدة</div><div class="wm-set-sub">حذف قائمة المقاطع التي شاهدتها</div></div>
                <button id="v15ClearWatchBtn" type="button" class="water-pill px-3.5 py-1.5 text-xs font-bold">محو</button>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">محو سجل البحث</div><div class="wm-set-sub">حذف عمليات البحث المحفوظة محلياً</div></div>
                <button id="v15ClearSearchBtn" type="button" class="water-pill px-3.5 py-1.5 text-xs font-bold">محو</button>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">استعادة المخفي (${hiddenCount})</div><div class="wm-set-sub">إلغاء إخفاء الفيديوهات والقنوات</div></div>
                <button id="v15ResetHiddenBtn" type="button" class="water-pill px-3.5 py-1.5 text-xs font-bold">استعادة</button>
              </div>
            </div>`;
        } else {
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">النسخ الاحتياطي الآمن</div>
            <div class="wm-set-card">
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">تصدير نسخة احتياطية (JSON)</div><div class="wm-set-sub">تحفظ إعداداتك وقوائمك بدون أي مفاتيح API</div></div>
                <button id="v15ExportBtn" type="button" class="water-pill active px-3.5 py-1.5 text-xs font-bold">تصدير</button>
              </div>
            </div>

            <div class="wm-set-section-title">عن وَمِيض</div>
            <div class="wm-set-card">
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">الإصدار</div><div class="wm-set-sub">تطبيق مشاهدة شخصي بهوية كحلي وذهبي</div></div>
                <span class="text-xs font-bold text-[#C9A96E]">WAMEED HTML v15</span>
              </div>
              <div class="wm-set-row" data-srow>
                <div><div class="wm-set-label">التخزين والخصوصية</div><div class="wm-set-sub">كل بياناتك وإعداداتك محفوظة محلياً داخل جهازك</div></div>
                <span class="text-xs font-bold t-primary">محلي 100%</span>
              </div>
            </div>`;
        }

        // Wire live search inside active tab
        document.getElementById('v15SettingsSearch')?.addEventListener('input', (e) => {
          const q = (e.target.value || '').trim().toLowerCase();
          pane.querySelectorAll('[data-srow]').forEach(row => {
            row.style.display = (!q || row.textContent.toLowerCase().includes(q)) ? '' : 'none';
          });
        });

        // Wire controls cleanly
        document.getElementById('v15ThemeSel')?.addEventListener('change', (e) => {
          state.theme = e.target.value; savePrefs();
          if (typeof renderThemeAndLang === 'function') renderThemeAndLang();
          showToast(state.theme === 'light' ? 'تم التفعيل: المظهر الفاتح' : 'تم التفعيل: المظهر الداكن');
        });
        document.getElementById('v15RegionSel')?.addEventListener('change', (e) => {
          state.regionCode = e.target.value; savePrefs(); showToast('تم تحديث الموقع الجغرافي');
        });
        document.getElementById('v15BlockShorts')?.addEventListener('change', (e) => {
          state.blockShorts = e.target.checked; savePrefs();
          document.documentElement.classList.toggle('wm-shorts-blocked', Boolean(state.blockShorts));
          const lbl = document.getElementById('quickShortsLabel');
          if (lbl) lbl.textContent = state.blockShorts ? 'الشورتس: متوقف' : 'الشورتس: مفعل';
          showToast(state.blockShorts ? 'تم إيقاف فيديوهات Shorts نهائياً' : 'تم تفعيل فيديوهات Shorts');
        });
        document.getElementById('v15FeedPreview')?.addEventListener('change', (e) => {
          state.feedAutoPreview = e.target.checked; savePrefs(); showToast('تم حفظ إعداد التشغيل في الخلاصات');
        });
        document.getElementById('v15Restricted')?.addEventListener('change', (e) => {
          state.restrictedMode = e.target.checked; savePrefs(); showToast(state.restrictedMode ? 'تم تفعيل وضع التقييد' : 'تم إيقاف وضع التقييد');
        });
        document.getElementById('v15StatsNerds')?.addEventListener('change', (e) => {
          state.statsForNerds = e.target.checked; savePrefs();
          const box = document.getElementById('statsForNerdsOverlay');
          if (box) box.classList.toggle('hidden', !state.statsForNerds);
          showToast(state.statsForNerds ? 'تم تفعيل الإحصاءات التقنية' : 'تم إيقاف الإحصاءات التقنية');
        });
        document.getElementById('v15SaveKeyBtn')?.addEventListener('click', () => {
          const val = (document.getElementById('v15ApiKeyInp')?.value || '').trim();
          state.ytApiKey = val;
          try { if (val) localStorage.setItem('wameed_yt_api_key', val); else localStorage.removeItem('wameed_yt_api_key'); } catch (_) {}
          savePrefs(); renderCleanSettings();
          showToast(val ? 'تم حفظ مفتاح YouTube محلياً بنجاح' : 'تم مسح مفتاح YouTube');
        });
        document.getElementById('v15NotifSubs')?.addEventListener('change', (e) => {
          if (!state.notifPrefs) state.notifPrefs = {};
          state.notifPrefs.subs = e.target.checked; savePrefs();
        });
        document.getElementById('v15OpenAccountsBtn')?.addEventListener('click', () => {
          overlay.classList.add('hidden');
          document.getElementById('openAccountModalBtn')?.click();
        });
        document.getElementById('v15QualitySel')?.addEventListener('change', (e) => {
          state.preferredQuality = e.target.value; savePrefs(); showToast('تم تحديث الجودة المفضّلة');
        });
        document.getElementById('v15Autoplay')?.addEventListener('change', (e) => {
          state.autoplayNext = e.target.checked; savePrefs();
        });
        document.getElementById('v15SeekStepSel')?.addEventListener('change', (e) => {
          state.seekStepSeconds = Number(e.target.value) || 10; savePrefs(); showToast(`النقر مرّتين: ${state.seekStepSeconds} ثانية`);
        });
        document.getElementById('v15ZoomFill')?.addEventListener('change', (e) => {
          state.zoomToFill = e.target.checked; savePrefs();
          document.documentElement.classList.toggle('wm-zoom-fill', Boolean(state.zoomToFill));
        });
        document.getElementById('v15DataSaver')?.addEventListener('change', (e) => {
          state.dataSaver = e.target.checked; savePrefs(); showToast(state.dataSaver ? 'تم تفعيل توفير البيانات' : 'تم إيقاف توفير البيانات');
        });
        document.getElementById('v15BreakSel')?.addEventListener('change', (e) => {
          state.breakReminderMins = Number(e.target.value) || 0; savePrefs();
          showToast(state.breakReminderMins ? `تذكير الاستراحة كل ${state.breakReminderMins} دقيقة` : 'تم إيقاف تذكير الاستراحة');
        });
        document.getElementById('v15Bedtime')?.addEventListener('change', (e) => {
          state.bedtimeReminder = e.target.checked; savePrefs();
        });
        document.getElementById('v15PauseSearch')?.addEventListener('change', (e) => {
          state.pauseSearchHistory = e.target.checked; savePrefs();
        });
        document.getElementById('v15ClearWatchBtn')?.addEventListener('click', () => {
          state.history = []; state.playbackPositions = {}; savePrefs(); showToast('تم محو سجل المشاهدة');
        });
        document.getElementById('v15ClearSearchBtn')?.addEventListener('click', () => {
          state.searchHistory = []; savePrefs(); showToast('تم محو سجل البحث');
        });
        document.getElementById('v15ResetHiddenBtn')?.addEventListener('click', () => {
          state.hiddenVideoIds = []; state.hiddenChannelNames = []; savePrefs();
          if (typeof renderHomeFeed === 'function') renderHomeFeed();
          renderCleanSettings();
          showToast('تمت استعادة المخفي');
        });
        document.getElementById('v15ExportBtn')?.addEventListener('click', () => {
          const safe = { ...state };
          delete safe.ytApiKey; delete safe.oauthAccessToken;
          const blob = new Blob([JSON.stringify(safe, null, 2)], { type: 'application/json' });
          const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'wameed-backup-safe.json'; a.click();
          showToast('تم تصدير النسخة الاحتياطية الآمنة');
        });

        if (window.lucide) lucide.createIcons();
      }

      renderSettingsWindow = renderCleanSettings;
      if (typeof attachWameedWaterLens === 'function') {
        attachWameedWaterLens(rail);
      }
      renderCleanSettings();
    }


    function initWameedButtonSettingsV16() {
      if (window.__wameedV16Init) return;
      window.__wameedV16Init = true;

      const overlay = document.getElementById('settingsWindowOverlay');
      const rail = document.getElementById('settingsCatRail');
      const pane = document.getElementById('settingsContentPane');
      if (!overlay || !rail || !pane) return;

      const SECTIONS = [
        { id: 'yt_general', icon: 'sliders', label: 'عام' },
        { id: 'yt_account', icon: 'user-check', label: 'الحساب' },
        { id: 'yt_video', icon: 'film', label: 'التشغيل' },
        { id: 'yt_time', icon: 'clock', label: 'الوقت والخصوصية' },
        { id: 'yt_about', icon: 'info', label: 'النسخ ولمحة' }
      ];

      function toggleBtn(id, icon, label, isOn) {
        return `
          <button id="${id}" type="button" data-srow class="wm-set-btn ${isOn ? 'is-on' : ''}">
            <div class="wm-set-btn-top">
              <i data-lucide="${icon}" class="w-4 h-4 text-[#C9A96E]"></i>
              <span class="wm-set-badge">${isOn ? 'مفعّل' : 'متوقف'}</span>
            </div>
            <span class="text-xs font-bold leading-snug">${label}</span>
          </button>`;
      }

      function renderButtonSettings() {
        if (!SECTIONS.some(s => s.id === state.activeSettingsTab)) state.activeSettingsTab = 'yt_general';

        rail.innerHTML = SECTIONS.map(tb => `
          <button type="button" data-stab="${tb.id}" class="water-pill ${state.activeSettingsTab === tb.id ? 'active' : ''} px-3.5 py-2 text-xs font-bold flex items-center gap-1.5">
            <i data-lucide="${tb.icon}" class="w-3.5 h-3.5 shrink-0"></i>
            <span>${tb.label}</span>
          </button>`).join('');

        rail.querySelectorAll('[data-stab]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.activeSettingsTab = btn.dataset.stab;
            renderSettingsWindow();
            if (typeof rail.__wmRepositionLens === 'function') {
              requestAnimationFrame(() => rail.__wmRepositionLens());
              setTimeout(() => rail.__wmRepositionLens(), 120);
            }
            if (window.lucide) lucide.createIcons();
          });
        });

        const searchBarHtml = `
          <div class="mb-3">
            <input id="v16SettingsSearch" type="search" placeholder="ابحث داخل الإعدادات..." class="glass-input w-full px-3.5 py-2 text-xs rounded-full" autocomplete="off">
          </div>`;

        const tab = state.activeSettingsTab;
        if (tab === 'yt_general') {
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">المظهر</div>
            <div class="wm-chip-group" data-srow>
              <button type="button" data-set-theme="dark" class="wm-choice-btn ${state.theme !== 'light' ? 'active' : ''}">${window.wmIcon('moon','wm-ico-gold')} داكن</button>
              <button type="button" data-set-theme="light" class="wm-choice-btn ${state.theme === 'light' ? 'active' : ''}">${window.wmIcon('sun','wm-ico-gold')} فاتح</button>
            </div>

            <div class="wm-set-section-title">الموقع الجغرافي</div>
            <div class="mt-2">
              <select id="ytRegionSelect" class="glass-panel w-full px-3 py-2 text-xs t-primary rounded-xl focus:outline-none"></select>
            </div>

            <div class="wm-set-section-title">خيارات سريعة</div>
            <div class="wm-btn-grid">
              <button id="v16BlockShortsBtn" type="button" data-srow class="wm-set-btn ${state.blockShorts ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="shield-off" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.blockShorts ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">إيقاف Shorts نهائياً</span></button>
              <button id="v16FeedPreviewBtn" type="button" data-srow class="wm-set-btn ${state.feedAutoPreview !== false ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="play-circle" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.feedAutoPreview !== false ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">التشغيل في الخلاصات</span></button>
              <button id="v16RestrictedBtn" type="button" data-srow class="wm-set-btn ${state.restrictedMode ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="shield-check" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.restrictedMode ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">وضع تقييد المحتوى</span></button>
              <button id="v16StatsNerdsBtn" type="button" data-srow class="wm-set-btn ${state.statsForNerds ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="activity" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.statsForNerds ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">الإحصاءات التقنية</span></button>
            </div>`;
        } else if (tab === 'yt_account') {
          const curKey = localStorage.getItem('wameed_yt_api_key') || state.ytApiKey || '';
          const masked = curKey ? (curKey.slice(0, 6) + '••••••' + curKey.slice(-4)) : 'غير محفوظ';
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">مفتاح YouTube Data API v3</div>
            <div class="wm-set-card p-3.5 space-y-2.5" data-srow>
              <div class="text-[11px] t-muted">الحالة: <span class="text-[#C9A96E] font-bold" dir="ltr">${escapeHtml(masked)}</span> — محفوظ محلياً داخل جهازك فقط</div>
              <div class="flex items-center gap-2">
                <input id="v16ApiKeyInp" type="password" value="${escapeHtml(curKey)}" placeholder="AIzaSy..." class="glass-input flex-1 px-3 py-2 text-xs rounded-xl" dir="ltr">
                <button id="v16SaveKeyBtn" type="button" class="wm-choice-btn active !flex-none px-4">حفظ</button>
              </div>
            </div>

            <div class="wm-set-section-title">الحسابات والإشعارات</div>
            <div class="wm-btn-grid">
              <button id="v16NotifSubsBtn" type="button" data-srow class="wm-set-btn ${state.notifPrefs?.subs !== false ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="bell" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.notifPrefs?.subs !== false ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">إشعارات الاشتراكات</span></button>
              <button id="v16ManageAccBtn" type="button" data-srow class="wm-set-btn">
                <div class="wm-set-btn-top"><i data-lucide="users" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">فتح</span></div>
                <span class="text-xs font-bold leading-snug">إدارة الحسابات المربوطة</span>
              </button>
            </div>`;
        } else if (tab === 'yt_video') {
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">الجودة المفضّلة</div>
            <div class="wm-chip-group" data-srow>
              ${[['auto','تلقائي'],['hd1080','1080p'],['hd720','720p'],['medium','360p']].map(([q,l]) =>
                `<button type="button" data-set-qual="${q}" class="wm-choice-btn ${(state.preferredQuality || 'auto') === q ? 'active' : ''}">${l}</button>`
              ).join('')}
            </div>

            <div class="wm-set-section-title">النقر مرّتين للتقديم / الترجيع</div>
            <div class="wm-chip-group" data-srow>
              ${[5,10,15,20,30,60].map(s =>
                `<button type="button" data-set-seek="${s}" class="wm-choice-btn ${(state.seekStepSeconds || 10) === s ? 'active' : ''}">${s}ث</button>`
              ).join('')}
            </div>

            <div class="wm-set-section-title">خيارات التشغيل</div>
            <div class="wm-btn-grid">
              <button id="v16AutoplayBtn" type="button" data-srow class="wm-set-btn ${state.autoplayNext !== false ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="skip-forward" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.autoplayNext !== false ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">تشغيل الفيديو التالي تلقائياً</span></button>
              <button id="v16ZoomFillBtn" type="button" data-srow class="wm-set-btn ${state.zoomToFill ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="maximize" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.zoomToFill ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">تكبير لملء الشاشة</span></button>
              <button id="v16DataSaverBtn" type="button" data-srow class="wm-set-btn ${state.dataSaver ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="gauge" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.dataSaver ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">وضع توفير البيانات</span></button>
              <button id="v16StatsNerdsBtn2" type="button" data-srow class="wm-set-btn ${state.statsForNerds ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="activity" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.statsForNerds ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">الإحصاءات التقنية</span></button>
            </div>`;
        } else if (tab === 'yt_time') {
          const todayMins = (state.watchMinutesByDay && state.watchMinutesByDay[new Date().toISOString().slice(0,10)]) || 0;
          const days = ['س','ح','ن','ث','ر','خ','ج'];
          const barsHtml = days.map((d, i) => {
            const val = i === 6 ? Math.max(6, todayMins) : [14, 28, 19, 35, 22, 40][i];
            const pct = Math.min(100, Math.max(12, Math.round((val / 60) * 100)));
            return `<div class="yt-time-col"><div class="yt-time-bar" style="height:${pct}%"></div><span class="text-[10px] t-muted">${d}</span></div>`;
          }).join('');
          const hiddenCount = (state.hiddenVideoIds?.length || 0) + (state.hiddenChannelNames?.length || 0);
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">وقت المشاهدة اليوم — ${todayMins} دقيقة</div>
            <div class="wm-set-card py-3"><div class="yt-time-bars px-2">${barsHtml}</div></div>

            <div class="wm-set-section-title">تذكيري بأخذ استراحة</div>
            <div class="wm-chip-group" data-srow>
              ${[[0,'إيقاف'],[15,'15 د'],[30,'30 د'],[60,'60 د']].map(([m,l]) =>
                `<button type="button" data-set-break="${m}" class="wm-choice-btn ${(state.breakReminderMins || 0) === m ? 'active' : ''}">${l}</button>`
              ).join('')}
            </div>

            <div class="wm-set-section-title">الخصوصية والسجل</div>
            <div class="wm-btn-grid">
              <button id="v16BedtimeBtn" type="button" data-srow class="wm-set-btn ${state.bedtimeReminder ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="moon" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.bedtimeReminder ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">تذكير وقت النوم</span></button>
              <button id="v16PauseSearchBtn" type="button" data-srow class="wm-set-btn ${state.pauseSearchHistory ? 'is-on' : ''}"><div class="wm-set-btn-top"><i data-lucide="search-x" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${state.pauseSearchHistory ? 'مفعّل' : 'متوقف'}</span></div><span class="text-xs font-bold leading-snug">إيقاف سجل البحث مؤقتاً</span></button>
              <button id="v16ClearWatchBtn" type="button" data-srow class="wm-set-btn">
                <div class="wm-set-btn-top"><i data-lucide="trash-2" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">إجراء</span></div>
                <span class="text-xs font-bold leading-snug">محو سجل المشاهدة</span>
              </button>
              <button id="v16ClearSearchBtn" type="button" data-srow class="wm-set-btn">
                <div class="wm-set-btn-top"><i data-lucide="eraser" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">إجراء</span></div>
                <span class="text-xs font-bold leading-snug">محو سجل البحث</span>
              </button>
              <button id="v16ResetHiddenBtn" type="button" data-srow class="wm-set-btn">
                <div class="wm-set-btn-top"><i data-lucide="eye" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">${hiddenCount}</span></div>
                <span class="text-xs font-bold leading-snug">استعادة المخفي</span>
              </button>
            </div>`;
        } else {
          pane.innerHTML = searchBarHtml + `
            <div class="wm-set-section-title">النسخ الاحتياطي ولمحة</div>
            <div class="wm-btn-grid">
              <button id="v16ExportBtn" type="button" data-srow class="wm-set-btn is-on">
                <div class="wm-set-btn-top"><i data-lucide="download" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">JSON</span></div>
                <span class="text-xs font-bold leading-snug">تصدير نسخة احتياطية آمنة</span>
              </button>
              <div class="wm-set-btn" data-srow>
                <div class="wm-set-btn-top"><i data-lucide="sparkles" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">v16</span></div>
                <span class="text-xs font-bold leading-snug">وَمِيض | محلي 100%</span>
              </div>
            </div>`;
        }

        // Live search filter
        document.getElementById('v16SettingsSearch')?.addEventListener('input', (e) => {
          const q = (e.target.value || '').trim().toLowerCase();
          pane.querySelectorAll('[data-srow]').forEach(el => {
            el.style.display = (!q || el.textContent.toLowerCase().includes(q)) ? '' : 'none';
          });
        });

        // Segmented choice button listeners
        pane.querySelectorAll('[data-set-theme]').forEach(b => b.addEventListener('click', () => {
          state.theme = b.dataset.setTheme; savePrefs();
          if (typeof renderThemeAndLang === 'function') renderThemeAndLang();
          renderSettingsWindow();
          showToast(state.theme === 'light' ? 'المظهر: فاتح' : 'المظهر: داكن');
        }));
        pane.querySelectorAll('[data-set-region]').forEach(b => b.addEventListener('click', () => {
          state.regionCode = b.dataset.setRegion; savePrefs(); renderSettingsWindow();
          showToast('تم تحديث الموقع الجغرافي');
        }));
        pane.querySelectorAll('[data-set-qual]').forEach(b => b.addEventListener('click', () => {
          state.preferredQuality = b.dataset.setQual; savePrefs(); renderSettingsWindow();
          showToast(`الجودة المفضّلة: ${b.textContent}`);
        }));
        pane.querySelectorAll('[data-set-seek]').forEach(b => b.addEventListener('click', () => {
          state.seekStepSeconds = Number(b.dataset.setSeek) || 10; savePrefs(); renderSettingsWindow();
          showToast(`النقر مرّتين: ${state.seekStepSeconds} ثانية`);
        }));
        pane.querySelectorAll('[data-set-break]').forEach(b => b.addEventListener('click', () => {
          state.breakReminderMins = Number(b.dataset.setBreak) || 0; savePrefs(); renderSettingsWindow();
          showToast(state.breakReminderMins ? `تذكير الاستراحة كل ${state.breakReminderMins} د` : 'تم إيقاف تذكير الاستراحة');
        }));

        // Toggle button listeners
        document.getElementById('v16BlockShortsBtn')?.addEventListener('click', () => {
          state.blockShorts = !state.blockShorts; savePrefs();
          document.documentElement.classList.toggle('wm-shorts-blocked', Boolean(state.blockShorts));
          const lbl = document.getElementById('quickShortsLabel');
          if (lbl) lbl.textContent = state.blockShorts ? 'الشورتس: متوقف' : 'الشورتس: مفعل';
          renderSettingsWindow();
          showToast(state.blockShorts ? 'تم إيقاف Shorts نهائياً' : 'تم تفعيل Shorts');
        });
        document.getElementById('v16FeedPreviewBtn')?.addEventListener('click', () => {
          state.feedAutoPreview = state.feedAutoPreview === false ? true : false;
          savePrefs(); renderSettingsWindow();
        });
        document.getElementById('v16RestrictedBtn')?.addEventListener('click', () => {
          state.restrictedMode = !state.restrictedMode; savePrefs(); renderSettingsWindow();
        });
        const toggleNerds = () => {
          state.statsForNerds = !state.statsForNerds; savePrefs();
          document.getElementById('statsForNerdsOverlay')?.classList.toggle('hidden', !state.statsForNerds);
          renderSettingsWindow();
        };
        document.getElementById('v16StatsNerdsBtn')?.addEventListener('click', toggleNerds);
        document.getElementById('v16StatsNerdsBtn2')?.addEventListener('click', toggleNerds);

        document.getElementById('v16SaveKeyBtn')?.addEventListener('click', () => {
          const val = (document.getElementById('v16ApiKeyInp')?.value || '').trim();
          state.ytApiKey = val;
          try { if (val) localStorage.setItem('wameed_yt_api_key', val); else localStorage.removeItem('wameed_yt_api_key'); } catch (_) {}
          savePrefs(); renderSettingsWindow();
          showToast(val ? 'تم حفظ مفتاح YouTube محلياً' : 'تم مسح مفتاح YouTube');
        });
        document.getElementById('v16NotifSubsBtn')?.addEventListener('click', () => {
          if (!state.notifPrefs) state.notifPrefs = {};
          state.notifPrefs.subs = state.notifPrefs.subs === false ? true : false;
          savePrefs(); renderSettingsWindow();
        });
        document.getElementById('v16ManageAccBtn')?.addEventListener('click', () => {
          overlay.classList.add('hidden');
          document.getElementById('openAccountModalBtn')?.click();
        });
        document.getElementById('v16AutoplayBtn')?.addEventListener('click', () => {
          state.autoplayNext = state.autoplayNext === false ? true : false;
          savePrefs(); renderSettingsWindow();
        });
        document.getElementById('v16ZoomFillBtn')?.addEventListener('click', () => {
          state.zoomToFill = !state.zoomToFill; savePrefs();
          document.documentElement.classList.toggle('wm-zoom-fill', Boolean(state.zoomToFill));
          renderSettingsWindow();
        });
        document.getElementById('v16DataSaverBtn')?.addEventListener('click', () => {
          state.dataSaver = !state.dataSaver; savePrefs(); renderSettingsWindow();
        });
        document.getElementById('v16BedtimeBtn')?.addEventListener('click', () => {
          state.bedtimeReminder = !state.bedtimeReminder; savePrefs(); renderSettingsWindow();
        });
        document.getElementById('v16PauseSearchBtn')?.addEventListener('click', () => {
          state.pauseSearchHistory = !state.pauseSearchHistory; savePrefs(); renderSettingsWindow();
        });
        document.getElementById('v16ClearWatchBtn')?.addEventListener('click', () => {
          state.history = []; state.playbackPositions = {}; savePrefs(); showToast('تم محو سجل المشاهدة');
        });
        document.getElementById('v16ClearSearchBtn')?.addEventListener('click', () => {
          state.searchHistory = []; savePrefs(); showToast('تم محو سجل البحث');
        });
        document.getElementById('v16ResetHiddenBtn')?.addEventListener('click', () => {
          state.hiddenVideoIds = []; state.hiddenChannelNames = []; savePrefs();
          if (typeof renderHomeFeed === 'function') renderHomeFeed();
          renderSettingsWindow();
          showToast('تمت استعادة المخفي');
        });
        document.getElementById('v16ExportBtn')?.addEventListener('click', () => {
          const safe = { ...state };
          delete safe.ytApiKey; delete safe.oauthAccessToken;
          const blob = new Blob([JSON.stringify(safe, null, 2)], { type: 'application/json' });
          const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'wameed-backup-safe.json'; a.click();
          showToast('تم تصدير النسخة الاحتياطية الآمنة');
        });

        if (window.lucide) lucide.createIcons();
      }

      renderSettingsWindow = renderButtonSettings;
      renderSettingsWindow();
    }


    function initWameedUnifiedSettingsV22() {
      if (window.__wameedV22Init) return;
      window.__wameedV22Init = true;

      const pane = document.getElementById('settingsContentPane');
      const rail = document.getElementById('settingsCatRail');
      if (!pane) return;

      // Apply choice setting WITHOUT re-rendering entire pane (zero flicker, silk-smooth lens glide!)
      function commitChoiceBtn(btn) {
        if (!btn) return;
        const group = btn.closest('.wm-chip-group');
        if (group) {
          group.querySelectorAll('button.wm-choice-btn').forEach(b => b.classList.toggle('active', b === btn));
        }
        if (btn.dataset.setTheme) {
          state.theme = btn.dataset.setTheme; savePrefs();
          if (typeof renderThemeAndLang === 'function') renderThemeAndLang();
          showToast(state.theme === 'light' ? 'المظهر: فاتح' : 'المظهر: داكن');
        } else if (btn.dataset.setRegion) {
          state.regionCode = btn.dataset.setRegion; savePrefs();
          showToast('تم تحديث الموقع الجغرافي');
        } else if (btn.dataset.setQual) {
          state.preferredQuality = btn.dataset.setQual; savePrefs();
          showToast('الجودة المفضّلة: ' + btn.textContent.trim());
        } else if (btn.dataset.setSeek) {
          state.seekStepSeconds = Number(btn.dataset.setSeek) || 10; savePrefs();
          showToast('النقر مرّتين: ' + state.seekStepSeconds + ' ثانية');
        } else if (btn.dataset.setBreak !== undefined) {
          state.breakReminderMins = Number(btn.dataset.setBreak) || 0; savePrefs();
          showToast(state.breakReminderMins ? `تذكير الاستراحة كل ${state.breakReminderMins} د` : 'تم إيقاف تذكير الاستراحة');
        }
      }

      // Attach ONE single lens & smooth drag controller to each .wm-chip-group
      function setupChoiceBar(group) {
        if (!group || group.dataset.wmV22Bar === '1') return;
        group.dataset.wmV22Bar = '1';

        // Clone buttons cleanly to strip V16's full-pane re-render click listeners
        const oldBtns = Array.from(group.querySelectorAll('button.wm-choice-btn'));
        oldBtns.forEach(ob => {
          const nb = ob.cloneNode(true);
          ob.parentElement.replaceChild(nb, ob);
        });

        const lens = document.createElement('div');
        lens.className = 'wm-s-lens';
        lens.setAttribute('aria-hidden', 'true');
        group.prepend(lens);

        const getBtns = () => Array.from(group.querySelectorAll('button.wm-choice-btn'));
        let dragging = false, activePid = null;

        const idxAtX = (x) => {
          const btns = getBtns();
          let i = btns.findIndex(b => { const r = b.getBoundingClientRect(); return x >= r.left && x <= r.right; });
          if (i >= 0) return i;
          let best = 0, bestD = Infinity;
          btns.forEach((b, idx) => {
            const r = b.getBoundingClientRect();
            const d = Math.abs(x - (r.left + r.right) / 2);
            if (d < bestD) { bestD = d; best = idx; }
          });
          return best;
        };

        const activeIdx = () => {
          const i = getBtns().findIndex(b => b.classList.contains('active'));
          return i >= 0 ? i : 0;
        };

        const placeLens = (idx, dragX = null) => {
          const btns = getBtns();
          if (!btns.length) return;
          const gr = group.getBoundingClientRect();
          if (gr.width <= 0) return;
          const btn = btns[Math.max(0, Math.min(btns.length - 1, idx))];
          const br = btn.getBoundingClientRect();
          const w = Math.max(42, br.width);
          lens.style.width = `${w}px`;
          if (dragX !== null) {
            const clamped = Math.max(4, Math.min(gr.width - 4 - w, dragX - gr.left - w / 2));
            lens.style.transform = `translate3d(${clamped}px, 0, 0) scale(1.06, 1.18)`;
            btns.forEach((b, bi) => b.classList.toggle('wm-mag', bi === idx));
          } else {
            btns.forEach(b => b.classList.remove('wm-mag'));
            const left = Math.max(4, Math.min(gr.width - 4 - w, br.left - gr.left));
            lens.style.transform = `translate3d(${left}px, 0, 0) scale(1, 1)`;
          }
          lens.classList.add('ready');
        };

        group.addEventListener('pointerdown', (e) => {
          if (e.button !== undefined && e.button !== 0) return;
          e.stopPropagation();
          dragging = true; activePid = e.pointerId;
          try { group.setPointerCapture(e.pointerId); } catch (_) {}
          lens.classList.add('dragging');
          placeLens(idxAtX(e.clientX), e.clientX);
        });

        group.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          e.preventDefault(); e.stopPropagation();
          placeLens(idxAtX(e.clientX), e.clientX);
        });

        const finish = (e, commit) => {
          if (!dragging) return;
          dragging = false;
          lens.classList.remove('dragging');
          if (activePid !== null) {
            try { if (group.hasPointerCapture(activePid)) group.releasePointerCapture(activePid); } catch (_) {}
            activePid = null;
          }
          if (commit && e) {
            const i = idxAtX(e.clientX);
            const chosen = getBtns()[i];
            if (chosen) {
              commitChoiceBtn(chosen);
              placeLens(i, null);
              return;
            }
          }
          placeLens(activeIdx(), null);
        };

        group.addEventListener('pointerup', (e) => finish(e, true));
        group.addEventListener('pointercancel', () => finish(null, false));

        requestAnimationFrame(() => placeLens(activeIdx(), null));
        setTimeout(() => placeLens(activeIdx(), null), 120);
        group.__v22Sync = () => placeLens(activeIdx(), null);
      }

      // Attach ONE single continuous clamped droplet to each 2x2 rounded-square box
      function setupSquareBox(grid) {
        if (!grid || (grid.parentElement && grid.parentElement.classList.contains('wm-s-box'))) return;
        const box = document.createElement('div');
        box.className = 'wm-s-box';
        grid.parentElement.insertBefore(box, grid);
        box.appendChild(grid);

        const droplet = document.createElement('div');
        droplet.className = 'wm-s-box-droplet';
        droplet.setAttribute('aria-hidden', 'true');
        box.prepend(droplet);

        const getCells = () => Array.from(grid.children).filter(el => el.classList.contains('wm-set-btn'));
        const PAD = 6;
        let dragging = false, activePid = null, startX = 0, startY = 0, moved = 0;
        let dW = 140, dH = 82, suppressClick = false;

        const nearestCell = (cx, cy) => {
          const cells = getCells();
          let best = cells[0] || null, bestD = Infinity;
          for (const c of cells) {
            const r = c.getBoundingClientRect();
            const d = Math.hypot(cx - (r.left + r.width / 2), cy - (r.top + r.height / 2));
            if (d < bestD) { bestD = d; best = c; }
          }
          return best;
        };

        const snapToCell = (cell) => {
          if (!cell) return;
          const br = box.getBoundingClientRect();
          const cr = cell.getBoundingClientRect();
          if (br.width <= 0 || cr.width <= 0) return;
          dW = cr.width; dH = cr.height;
          const x = Math.max(PAD, Math.min(br.width - dW - PAD, cr.left - br.left));
          const y = Math.max(PAD, Math.min(br.height - dH - PAD, cr.top - br.top));
          droplet.classList.remove('dragging');
          droplet.style.width = `${dW}px`;
          droplet.style.height = `${dH}px`;
          droplet.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1, 1)`;
          droplet.classList.add('ready');
        };

        const followClamped = (cx, cy) => {
          const br = box.getBoundingClientRect();
          if (br.width <= 0 || br.height <= 0) return;
          const rawX = (cx - br.left) - (dW / 2);
          const rawY = (cy - br.top) - (dH / 2);
          const x = Math.max(PAD, Math.min(br.width - dW - PAD, rawX));
          const y = Math.max(PAD, Math.min(br.height - dH - PAD, rawY));
          droplet.classList.add('dragging', 'ready');
          droplet.style.width = `${dW}px`;
          droplet.style.height = `${dH}px`;
          droplet.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03, 1.03)`;
        };

        let captured = false;
        box.addEventListener('pointerdown', (e) => {
          if (e.button !== undefined && e.button !== 0) return;
          const c = nearestCell(e.clientX, e.clientY);
          if (c) { const r = c.getBoundingClientRect(); if (r.width > 0) { dW = r.width; dH = r.height; } }
          dragging = true; captured = false; activePid = e.pointerId; startX = e.clientX; startY = e.clientY; moved = 0;
          if (c) snapToCell(c);
        });

        box.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          moved = Math.max(moved, Math.hypot(e.clientX - startX, e.clientY - startY));
          if (moved > 8) {
            if (!captured) {
              captured = true;
              try { box.setPointerCapture(e.pointerId); } catch (_) {}
            }
            e.preventDefault();
            followClamped(e.clientX, e.clientY);
          }
        });

        const endBox = (e, cancelled) => {
          if (!dragging) return;
          dragging = false;
          if (captured && activePid !== null) {
            try { if (box.hasPointerCapture(activePid)) box.releasePointerCapture(activePid); } catch (_) {}
          }
          captured = false;
          activePid = null;
          const target = e ? nearestCell(e.clientX, e.clientY) : getCells()[0];
          snapToCell(target);
          if (!cancelled && moved > 8 && target) {
            try { target.click(); } catch (_) {}
            suppressClick = true;
            setTimeout(() => { suppressClick = false; }, 180);
          }
        };

        box.addEventListener('pointerup', (e) => endBox(e, false));
        box.addEventListener('pointercancel', () => endBox(null, true));
        box.addEventListener('click', (e) => {
          if (suppressClick) {
            e.preventDefault();
            e.stopPropagation();
          }
        }, true);

        const initCell = getCells().find(c => c.classList.contains('is-on')) || getCells()[0];
        requestAnimationFrame(() => snapToCell(initCell));
        setTimeout(() => snapToCell(initCell), 120);
        box.__v22Sync = () => snapToCell(getCells().find(c => c.classList.contains('is-on')) || getCells()[0]);
      }

      function decoratePane() {
        pane.querySelectorAll('.wm-chip-group').forEach(setupChoiceBar);
        pane.querySelectorAll('.wm-btn-grid').forEach(setupSquareBox);
        if (rail && typeof rail.__wmRepositionLens === 'function') rail.__wmRepositionLens();
      }

      function syncAll() {
        pane.querySelectorAll('.wm-chip-group').forEach(g => { if (g.__v22Sync) g.__v22Sync(); });
        pane.querySelectorAll('.wm-s-box').forEach(b => { if (b.__v22Sync) b.__v22Sync(); });
        if (rail && typeof rail.__wmRepositionLens === 'function') rail.__wmRepositionLens();
      }

      const _origRenderV22 = renderSettingsWindow;
      renderSettingsWindow = function () {
        _origRenderV22();
        pane.classList.remove('wm-v22-anim');
        void pane.offsetWidth;
        pane.classList.add('wm-v22-anim');
        decoratePane();
      // Safety net: whenever #settingsContentPane content is replaced by ANY tab/toggle, decorate immediately
      let v22Timer = null;
      const paneObs = new MutationObserver(() => {
        if (pane.querySelector('.wm-chip-group:not([data-wm-v22-bar="1"])') ||
            pane.querySelector('.wm-btn-grid:not(.wm-s-box > .wm-btn-grid)')) {
          clearTimeout(v22Timer);
          v22Timer = setTimeout(() => { decoratePane(); requestAnimationFrame(syncAll); }, 16);
        }
      });
      paneObs.observe(pane, { childList: true });
        requestAnimationFrame(syncAll);
        setTimeout(syncAll, 120);
        setTimeout(syncAll, 260);
      };

      document.getElementById('openSettingsWindowBtn')?.addEventListener('click', () => {
        setTimeout(syncAll, 90);
        setTimeout(syncAll, 240);
      });
      window.addEventListener('resize', () => {
        if (!document.getElementById('settingsWindowOverlay')?.classList.contains('hidden')) syncAll();
      });

      decoratePane();
    }


    function initWameedRealFunctionalityV23() {
      if (window.__wameedV23Init) return;
      window.__wameedV23Init = true;

      // A. Live YouTube API Interceptor: enforces regionCode & restrictedMode (safeSearch=strict) on EVERY real YouTube request
      if (!window.__wameedFetchHooked && typeof window.fetch === 'function') {
        window.__wameedFetchHooked = true;
        const _origFetch = window.fetch.bind(window);
        window.fetch = function (input, init) {
          try {
            const rawUrl = typeof input === 'string' ? input : (input && input.url ? input.url : '');
            if (rawUrl.includes('googleapis.com/youtube/v3/')) {
              const u = new URL(rawUrl);
              if (u.pathname.endsWith('/search') || u.pathname.endsWith('/videos')) {
                if (state.regionCode) u.searchParams.set('regionCode', state.regionCode);
              }
              if (u.pathname.endsWith('/search')) {
                u.searchParams.set('safeSearch', state.restrictedMode ? 'strict' : 'moderate');
              }
              return _origFetch(typeof input === 'string' ? u.toString() : new Request(u.toString(), input), init);
            }
          } catch (_) {}
          return _origFetch(input, init);
        };
      }

      // B. Apply all live functional DOM/player states from preferences
      function applyAllLiveFunctionalStates() {
        // 1. Feed auto-preview toggle
        const noPreview = (state.feedAutoPreview === false) || Boolean(state.dataSaver);
        document.documentElement.classList.toggle('wm-no-feed-preview', noPreview);

        // 2. Data Saver: genuinely downgrade thumbnails to mqdefault.jpg & request lower player quality
        document.documentElement.classList.toggle('wm-data-saver', Boolean(state.dataSaver));
        if (state.dataSaver) {
          document.querySelectorAll('img[src*="i.ytimg.com/vi/"]').forEach(img => {
            if (img.src.includes('maxresdefault.jpg') || img.src.includes('hqdefault.jpg')) {
              img.dataset.origThumb = img.dataset.origThumb || img.src;
              img.src = img.src.replace(/maxresdefault\.jpg|hqdefault\.jpg/, 'mqdefault.jpg');
            }
          });
        } else {
          document.querySelectorAll('img[data-orig-thumb]').forEach(img => {
            img.src = img.dataset.origThumb;
          });
        }

        // 3. Player Quality Enforcement (auto / hd1080 / hd720 / medium)
        const targetQ = state.dataSaver ? 'medium' : (state.preferredQuality === 'auto' ? 'default' : (state.preferredQuality || 'default'));
        try {
          if (typeof ytPlayer !== 'undefined' && ytPlayer && typeof ytPlayer.setPlaybackQuality === 'function') {
            ytPlayer.setPlaybackQuality(targetQ);
          }
        } catch (_) {}

        // 4. Restricted Mode local feed filter
        const restrictedWords = ['18+', '+18', 'للكبار فقط', 'nsfw'];
        document.querySelectorAll('.video-card, article[data-video-id]').forEach(card => {
          const txt = (card.textContent || '').toLowerCase();
          const blocked = Boolean(state.restrictedMode) && restrictedWords.some(w => txt.includes(w));
          if (blocked) card.dataset.restrictedHidden = '1';
          if (blocked) card.style.display = 'none';
          else if (card.dataset.restrictedHidden === '1') {
            card.style.display = '';
            delete card.dataset.restrictedHidden;
          }
        });

        // 5. Subscriptions Notification Dot
        const subsTab = document.querySelector('#waterDock [data-dock="subscriptions"]');
        if (subsTab) {
          let dot = subsTab.querySelector('.wm-subs-notif-dot');
          if (!dot) {
            dot = document.createElement('span');
            dot.className = 'wm-subs-notif-dot';
            subsTab.appendChild(dot);
          }
          dot.classList.toggle('hidden', state.notifPrefs?.subs === false);
        }

        // 6. Block opening Shorts view if blockShorts is active
        document.documentElement.classList.toggle('wm-shorts-blocked', Boolean(state.blockShorts));
      }
      window.applyAllLiveFunctionalStates = applyAllLiveFunctionalStates;

      // Re-apply functional states whenever prefs save or view switches
      const _origSaveV23 = savePrefs;
      savePrefs = function () {
        _origSaveV23();
        applyAllLiveFunctionalStates();
      };

      const _origSetViewV23 = setView;
      setView = function (v) {
        if (v === 'shorts' && state.blockShorts) {
          showToast('فيديوهات Shorts متوقفة من الإعدادات');
          return;
        }
        _origSetViewV23(v);
        setTimeout(applyAllLiveFunctionalStates, 120);
      };

      // C. Pause Search History enforcement on #searchForm
      const searchForm = document.getElementById('searchForm');
      if (searchForm) {
        searchForm.addEventListener('submit', () => {
          if (state.pauseSearchHistory) {
            const snap = Array.isArray(state.searchHistory) ? [...state.searchHistory] : [];
            setTimeout(() => {
              state.searchHistory = snap;
              try { localStorage.setItem('wameed_search_history', JSON.stringify(snap)); } catch (_) {}
            }, 60);
          }
        }, true);
      }

      // D. Live Watch-Time Tracker (increments today's minutes every 60s while watching)
      setInterval(() => {
        const watching = !document.getElementById('view-watch')?.classList.contains('hidden');
        if (!watching) return;
        const todayKey = new Date().toISOString().slice(0, 10);
        if (!state.watchMinutesByDay || typeof state.watchMinutesByDay !== 'object') state.watchMinutesByDay = {};
        state.watchMinutesByDay[todayKey] = (state.watchMinutesByDay[todayKey] || 0) + 1;
        savePrefs();
      }, 60000);

      // E. Real Bedtime Reminder (active clock check 23:00 - 06:00) + Pause video on Break Reminder
      let bedtimeShownOnce = false;
      setInterval(() => {
        if (!state.bedtimeReminder || bedtimeShownOnce) return;
        const hr = new Date().getHours();
        const isNight = (hr >= 23 || hr < 6);
        const watching = !document.getElementById('view-watch')?.classList.contains('hidden');
        if (isNight && watching) {
          bedtimeShownOnce = true;
          try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.pauseVideo) ytPlayer.pauseVideo(); } catch (_) {}
          const modal = document.getElementById('ytBreakModal');
          const msg = document.getElementById('ytBreakModalMsg');
          if (msg) msg.textContent = 'حان وقت النوم الآن. أوقفنا التشغيل مؤقتاً لتأخذ قسطك من الراحة.';
          modal?.classList.remove('hidden');
        }
      }, 30000);

      // Pause video whenever Break Reminder opens
      const breakModal = document.getElementById('ytBreakModal');
      if (breakModal) {
        new MutationObserver(() => {
          if (!breakModal.classList.contains('hidden')) {
            try { if (typeof ytPlayer !== 'undefined' && ytPlayer?.pauseVideo) ytPlayer.pauseVideo(); } catch (_) {}
          }
        }).observe(breakModal, { attributes: true, attributeFilter: ['class'] });
      }

      // F. Autoplay Next Video on player end + Keyboard Arrow Left/Right using state.seekStepSeconds
      document.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
        if (document.getElementById('view-watch')?.classList.contains('hidden')) return;
        const step = Number(state.seekStepSeconds) || 10;
        if (e.key === 'ArrowRight' && typeof seekRelative === 'function') { e.preventDefault(); seekRelative(step); }
        if (e.key === 'ArrowLeft' && typeof seekRelative === 'function') { e.preventDefault(); seekRelative(-step); }
      });

      // Poll YouTube player end state cleanly for real Autoplay Next
      let autoplayTriggeredForId = null;
      setInterval(() => {
        if (state.autoplayNext === false) return;
        if (document.getElementById('view-watch')?.classList.contains('hidden')) return;
        try {
          if (typeof ytPlayer !== 'undefined' && ytPlayer?.getPlayerState && ytPlayer.getPlayerState() === 0) {
            if (autoplayTriggeredForId === state.currentVideoId) return;
            autoplayTriggeredForId = state.currentVideoId;
            const list = (typeof state.videos !== 'undefined' && Array.isArray(state.videos)) ? state.videos : [];
            const idx = list.findIndex(v => v.id === state.currentVideoId);
            const nextV = list[idx + 1] || list[0];
            if (nextV && typeof openWatch === 'function') {
              showToast('التشغيل التلقائي: ' + (nextV.title || 'الفيديو التالي'));
              setTimeout(() => openWatch(nextV.id), 1200);
            }
          }
        } catch (_) {}
      }, 1500);

      // G. Enhance Settings Tab 2 (Live API Key Verification) & Tab 5 (Real JSON Backup Import) & Region live refetch
      const _origRenderSettingsV23 = renderSettingsWindow;
      renderSettingsWindow = function () {
        _origRenderSettingsV23();

        // 1. Live YouTube API Key verification & instant feed refresh
        const saveKeyBtn = document.getElementById('v16SaveKeyBtn');
        if (saveKeyBtn && !saveKeyBtn.dataset.v23Live) {
          saveKeyBtn.dataset.v23Live = '1';
          saveKeyBtn.addEventListener('click', async () => {
            const key = (document.getElementById('v16ApiKeyInp')?.value || localStorage.getItem('wameed_yt_api_key') || '').trim();
            if (!key) return;
            showToast('جاري التحقق من مفتاح YouTube...');
            try {
              const res = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=${encodeURIComponent(state.regionCode || 'SA')}&maxResults=1&key=${encodeURIComponent(key)}`);
              if (res.ok) {
                showToast('مفتاح YouTube متصل وشغّال — جاري تحديث الفيديوهات');
                if (typeof fetchRealYouTubeVideos === 'function') fetchRealYouTubeVideos('');
              } else {
                showToast('تنبيه: المفتاح محفوظ لكن YouTube أعاد خطأ ' + res.status);
              }
            } catch (_) {
              showToast('تم حفظ المفتاح محلياً (تحقق من الاتصال عند التحديث)');
            }
          });
        }

        // 2. Real Import Backup JSON button in Tab 5 (النسخ ولمحة)
        const exportBtn = document.getElementById('v16ExportBtn');
        if (exportBtn && !document.getElementById('v23ImportBtn')) {
          const grid = exportBtn.parentElement;
          const impBtn = document.createElement('button');
          impBtn.id = 'v23ImportBtn';
          impBtn.type = 'button';
          impBtn.setAttribute('data-srow', '');
          impBtn.className = 'wm-set-btn';
          impBtn.innerHTML = '<div class="wm-set-btn-top"><i data-lucide="upload" class="w-4 h-4 text-[#C9A96E]"></i><span class="wm-set-badge">JSON</span></div><span class="text-xs font-bold leading-snug">استيراد نسخة احتياطية</span>';
          const fileInp = document.createElement('input');
          fileInp.type = 'file';
          fileInp.accept = 'application/json,.json';
          fileInp.className = 'hidden';
          impBtn.addEventListener('click', () => fileInp.click());
          fileInp.addEventListener('change', async () => {
            const f = fileInp.files && fileInp.files[0];
            if (!f) return;
            try {
              const data = JSON.parse(await f.text());
              if (data && typeof data === 'object') {
                delete data.ytApiKey; delete data.oauthAccessToken;
                Object.assign(state, data);
                savePrefs();
                if (typeof renderThemeAndLang === 'function') renderThemeAndLang();
                if (typeof renderHomeFeed === 'function') renderHomeFeed();
                renderSettingsWindow();
                showToast('تمت استعادة النسخة الاحتياطية بنجاح');
              }
            } catch (_) {
              showToast('ملف النسخة الاحتياطية غير صالح');
            }
          });
          grid.insertBefore(impBtn, exportBtn.nextSibling);
          grid.appendChild(fileInp);
          if (window.lucide) lucide.createIcons();
        }

        // 3. Instant UI refresh after Clear Watch History & Clear Search History
        document.getElementById('v16ClearWatchBtn')?.addEventListener('click', () => {
          if (typeof renderContinueWatching === 'function') renderContinueWatching();
          if (typeof renderYouProfileSection === 'function') renderYouProfileSection();
        });
        document.getElementById('v16ClearSearchBtn')?.addEventListener('click', () => {
          if (typeof renderSearchHistory === 'function') renderSearchHistory();
        });
      };

      // 4. Region change triggers live YouTube refresh when API key is present
      document.getElementById('settingsContentPane')?.addEventListener('pointerup', (e) => {
        const regBtn = e.target.closest('button[data-set-region]');
        if (regBtn && (localStorage.getItem('wameed_yt_api_key') || state.ytApiKey)) {
          setTimeout(() => {
            if (typeof fetchRealYouTubeVideos === 'function') fetchRealYouTubeVideos('');
          }, 150);
        }
      });

      applyAllLiveFunctionalStates();
    }


    function attachV24Capsule(bar, isCompact = false) {
      if (!bar) return;
      const getBtns = () => Array.from(bar.querySelectorAll(':scope > button'));
      if (getBtns().length < 2) return;

      bar.classList.add('wm-v24-capsule');
      if (isCompact) bar.classList.add('wm-v24-compact');
      // Remove legacy grid class on #videoFilterGroup so it lays out cleanly inside the capsule
      bar.classList.remove('grid', 'grid-cols-4', 'flex-wrap');

      let lens = bar.querySelector(':scope > .wm-v24-lens');
      if (!lens) {
        lens = document.createElement('div');
        lens.className = 'wm-v24-lens';
        lens.setAttribute('aria-hidden', 'true');
        bar.prepend(lens);
      }

      const activeIdx = () => {
        const i = getBtns().findIndex(b => b.classList.contains('active'));
        return i >= 0 ? i : 0;
      };

      const placeLens = (idx, dragClientX = null) => {
        const btns = getBtns();
        if (!btns.length) return;
        const br = bar.getBoundingClientRect();
        if (br.width <= 0) return;
        const btn = btns[Math.max(0, Math.min(btns.length - 1, idx))];
        const tr = btn.getBoundingClientRect();
        const w = Math.max(36, tr.width);
        lens.style.width = `${w}px`;

        if (dragClientX !== null) {
          // Use offsetLeft origin safe for scrollable flex containers
          const xInBar = (dragClientX - br.left) + bar.scrollLeft;
          const leftPos = Math.max(4, Math.min(bar.scrollWidth - w - 4, xInBar - w / 2));
          lens.style.transform = `translate3d(${leftPos}px, 0, 0) scale(1.04, 1.12)`;
          btns.forEach((b, bi) => b.classList.toggle('wm-v24-mag', bi === idx));
          if (dragClientX < br.left + 26) bar.scrollLeft -= 8;
          else if (dragClientX > br.right - 26) bar.scrollLeft += 8;
        } else {
          btns.forEach(b => b.classList.remove('wm-v24-mag'));
          const leftPos = (tr.left - br.left) + bar.scrollLeft;
          lens.style.transform = `translate3d(${leftPos}px, 0, 0) scale(1, 1)`;
        }
        lens.classList.add('ready');
      };

      const idxAtX = (cx) => {
        const btns = getBtns();
        let i = btns.findIndex(b => { const r = b.getBoundingClientRect(); return cx >= r.left && cx <= r.right; });
        if (i >= 0) return i;
        let best = 0, bestD = Infinity;
        btns.forEach((b, idx) => {
          const r = b.getBoundingClientRect();
          const d = Math.abs(cx - (r.left + r.right) / 2);
          if (d < bestD) { bestD = d; best = idx; }
        });
        return best;
      };

      if (bar.dataset.wmV24Bound !== '1') {
        bar.dataset.wmV24Bound = '1';
        let dragging = false, capturing = false, activePid = null, moved = 0, startX = 0, startY = 0, suppressClick = false;

        bar.addEventListener('pointerdown', (e) => {
          if (e.button !== undefined && e.button !== 0) return;
          e.stopPropagation();
          dragging = true; capturing = false; activePid = e.pointerId; startX = e.clientX; startY = e.clientY; moved = 0;
        });

        bar.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const dx = Math.abs(e.clientX - startX);
          const dy = Math.abs(e.clientY - startY);
          // Yield to vertical scroll inside #playerSettingsSheet
          if (!capturing && dy > 10 && dy > dx) {
            dragging = false; activePid = null;
            return;
          }
          moved = Math.max(moved, dx);
          if (!capturing && dx > 6) {
            capturing = true;
            try { bar.setPointerCapture(e.pointerId); } catch (_) {}
            lens.classList.add('dragging');
          }
          if (capturing) {
            e.preventDefault(); e.stopPropagation();
            placeLens(idxAtX(e.clientX), e.clientX);
          }
        });

        const end = (e, cancelled) => {
          if (!dragging) return;
          const wasCapturing = capturing;
          dragging = false; capturing = false;
          lens.classList.remove('dragging');
          if (activePid !== null) {
            try { if (bar.hasPointerCapture(activePid)) bar.releasePointerCapture(activePid); } catch (_) {}
            activePid = null;
          }
          if (wasCapturing && !cancelled) {
            const targetIdx = e ? idxAtX(e.clientX) : activeIdx();
            const chosen = getBtns()[targetIdx];
            if (chosen) {
              try { chosen.click(); } catch (_) {}
              suppressClick = true;
              setTimeout(() => { suppressClick = false; }, 180);
            }
          }
          setTimeout(() => placeLens(activeIdx(), null), 20);
        };

        bar.addEventListener('pointerup', (e) => end(e, false));
        bar.addEventListener('pointercancel', () => end(null, true));
        bar.addEventListener('click', (e) => {
          if (suppressClick) { e.preventDefault(); e.stopPropagation(); return; }
          setTimeout(() => placeLens(activeIdx(), null), 30);
        }, true);
        bar.addEventListener('scroll', () => { if (!dragging) placeLens(activeIdx(), null); }, { passive: true });
      }

      bar.__wmV24Sync = () => placeLens(activeIdx(), null);
      requestAnimationFrame(() => placeLens(activeIdx(), null));
      setTimeout(() => placeLens(activeIdx(), null), 120);
    }

    function initWameedPlayerCapsulesV24() {
      if (window.__wameedV24Init) return;
      window.__wameedV24Init = true;

      function applyAll() {
        ['sheetQualityPills', 'sheetSpeedPills', 'sheetCaptionPills', 'sheetAudioEqPills', 'videoFilterGroup'].forEach(id => {
          const el = document.getElementById(id);
          if (el) attachV24Capsule(el, false);
        });
        const topSort = document.getElementById('sortCommentsTop');
        if (topSort && topSort.parentElement) {
          attachV24Capsule(topSort.parentElement, true);
        }
      }

      function syncAll() {
        document.querySelectorAll('.wm-v24-capsule').forEach(c => {
          if (typeof c.__wmV24Sync === 'function') c.__wmV24Sync();
        });
      }

      // Sync whenever player settings panel opens or watch view updates
      document.getElementById('hudSettingsBtn')?.addEventListener('click', () => {
        setTimeout(() => { applyAll(); syncAll(); }, 60);
        setTimeout(() => { applyAll(); syncAll(); }, 200);
      });

      const _origSetViewV24 = setView;
      setView = function (v) {
        _origSetViewV24(v);
        if (v === 'watch') {
          setTimeout(() => { applyAll(); syncAll(); }, 100);
          setTimeout(() => { applyAll(); syncAll(); }, 260);
        }
      };

      // Observe dynamic pill population inside #sheetQualityPills / #sheetSpeedPills / etc. (ignore own lens node)
      const obs = new MutationObserver((muts) => {
        const hasBtnChange = muts.some(m =>
          Array.from(m.addedNodes).some(n => n.nodeType === 1 && n.tagName === 'BUTTON') ||
          Array.from(m.removedNodes).some(n => n.nodeType === 1 && n.tagName === 'BUTTON')
        );
        if (!hasBtnChange) return;
        clearTimeout(window.__wmV24Timer);
        window.__wmV24Timer = setTimeout(() => { applyAll(); syncAll(); }, 80);
      });
      ['sheetQualityPills', 'sheetSpeedPills', 'sheetCaptionPills', 'sheetAudioEqPills', 'videoFilterGroup'].forEach(id => {
        const el = document.getElementById(id);
        if (el) obs.observe(el, { childList: true });
      });

      window.addEventListener('resize', syncAll);
      applyAll();
    }


    function initWameedGlobalPolishV25() {
      if (window.__wameedV25Init) return;
      window.__wameedV25Init = true;

      // Clean comment composer placeholder (removes garbled multi-token overlap)
      const cInput = document.querySelector('#commentForm input:not([type="hidden"])');
      if (cInput) {
        cInput.setAttribute('placeholder', 'أضف تعليقاً...');
        cInput.setAttribute('dir', 'auto');
      }

      // Keep top-level search input crisp in both themes
      const sInp = document.getElementById('searchInput');
      if (sInp) sInp.setAttribute('dir', 'auto');

      // Gentle tap feedback on interactive water-pills across the app
      document.addEventListener('pointerdown', (e) => {
        const pill = e.target.closest('button.water-pill, button.wm-set-btn');
        if (!pill) return;
        try { if (navigator.vibrate) navigator.vibrate(4); } catch (_) {}
      }, { passive: true });
    }


    function initWameedBugfixesV26() {
      if (window.__wameedV26Init) return;
      window.__wameedV26Init = true;

      // FIX 1: Guaranteed HUD recovery on ANY tap inside #playerStage when HUD is hidden
      const stage = document.getElementById('playerStage');
      const hud = document.getElementById('playerHud');
      if (stage && hud) {
        // V40: Removed competing stage click listener; #gestureLayer is the single source of truth.
      }

      // FIX 2: Keep V24 capsule lens glued to exact .active button across clicks, mutations & sheet opens
      function fixCapsuleSync(bar) {
        if (!bar || bar.dataset.wmV26Synced === '1') return;
        bar.dataset.wmV26Synced = '1';

        const getBtns = () => Array.from(bar.querySelectorAll(':scope > button'));
        const getLens = () => bar.querySelector(':scope > .wm-v24-lens');

        const syncNow = (targetBtn = null) => {
          const btns = getBtns();
          const lens = getLens();
          if (!btns.length || !lens) return;
          const active = targetBtn || btns.find(b => b.classList.contains('active')) || btns[0];
          const br = bar.getBoundingClientRect();
          const tr = active.getBoundingClientRect();
          if (br.width <= 0 || tr.width <= 0) return;

          const leftPx = Math.round(((tr.left - br.left) + bar.scrollLeft) * 10) / 10;
          const nextW = `${Math.max(36, Math.round(tr.width * 10) / 10)}px`;
          const nextT = `translate3d(${leftPx}px, 0, 0) scale(1, 1)`;
          if (lens.style.width !== nextW) lens.style.width = nextW;
          if (lens.style.transform !== nextT) lens.style.transform = nextT;
          if (!lens.classList.contains('ready')) lens.classList.add('ready');
        };

        bar.addEventListener('click', (e) => {
          const btn = e.target.closest('button');
          if (!btn || btn.parentElement !== bar) return;
          getBtns().forEach(b => b.classList.toggle('active', b === btn));
          requestAnimationFrame(() => syncNow(btn));
        });

        // V28: Removed classObs MutationObserver that fought drag (wm-v24-mag) and caused main-thread freeze.
        // V27 updates .active in-place and calls bar.__wmV24Sync() directly when needed.

        bar.__wmV24Sync = () => syncNow(null);
        requestAnimationFrame(() => syncNow(null));
        setTimeout(() => syncNow(null), 120);
      }

      function applyV26ToAll() {
        ['sheetQualityPills', 'sheetSpeedPills', 'sheetCaptionPills', 'sheetAudioEqPills', 'videoFilterGroup'].forEach(id => {
          const el = document.getElementById(id);
          if (el) fixCapsuleSync(el);
        });
        const topSort = document.getElementById('sortCommentsTop');
        if (topSort && topSort.parentElement) fixCapsuleSync(topSort.parentElement);
      }

      document.getElementById('hudSettingsBtn')?.addEventListener('click', () => {
        setTimeout(applyV26ToAll, 50);
        setTimeout(() => {
          applyV26ToAll();
          document.querySelectorAll('.wm-v24-capsule').forEach(c => { if (c.__wmV24Sync) c.__wmV24Sync(); });
        }, 180);
      });

      applyV26ToAll();
      setTimeout(applyV26ToAll, 300);
    }


    function initWameedV31AccountAndSubs() {
      if (window.__wameedV31Init) return;
      window.__wameedV31Init = true;

      // Dedicated Account Modal open/close
      const accModal = document.getElementById('accountProfileModal');
      const openAcc = () => {
        if (!accModal) return;
        accModal.classList.remove('hidden');
        if (typeof refreshIcons === 'function') refreshIcons();
      };
      const closeAcc = () => accModal?.classList.add('hidden');
      document.getElementById('libOpenAccountBtn')?.addEventListener('click', openAcc);
      document.getElementById('closeAccountProfileModalBtn')?.addEventListener('click', closeAcc);
      accModal?.addEventListener('click', (e) => { if (e.target === accModal) closeAcc(); });
      // Wire closing the account modal when jumping to Settings / Switch / Connect / Study
      ['youOpenSettingsBtn', 'youSwitchAccountBtn', 'youKeyConnectBtn', 'youStudyProgressBtn'].forEach(id => {
        document.getElementById(id)?.addEventListener('click', () => closeAcc());
      });

      // Channel Logos Cache & Batched YouTube Data API v3 Fetcher (50 IDs per request)
      const LOGO_CACHE_KEY = 'wameed_channel_logos_cache_v1';
      let logoCache = {};
      try { logoCache = JSON.parse(localStorage.getItem(LOGO_CACHE_KEY) || '{}'); } catch (_) {}

      const getAllSubChannelsList = () => {
        const list = [];
        const seen = new Set();
        const pushCh = (name, id = '', logo = '') => {
          const cleanName = (name || '').trim();
          const cleanId = (id || '').trim();
          const key = cleanId || cleanName;
          if (!key || seen.has(key)) return;
          seen.add(key);
          const cached = (cleanId && logoCache[cleanId]) || (cleanName && logoCache[cleanName]) || {};
          list.push({
            name: cleanName || cached.name || cleanId.slice(0, 10),
            channelId: cleanId || cached.channelId || '',
            logo: logo || cached.logo || ''
          });
        };

        // 1) All channels in state.subscribedChannels
        (state.subscribedChannels || []).forEach(ch => {
          const match = (state.videos || []).find(v => v.channel === ch);
          pushCh(ch, match?.channelId || '', match?.channelLogo || '');
        });

        // 2) All imported Takeout channel IDs (shows ALL subscribed channels even if not in current 24 videos!)
        try {
          const rawIds = JSON.parse(localStorage.getItem('wameed_yt_sub_ids_v1') || '[]');
          (rawIds || []).forEach(cid => {
            const match = (state.videos || []).find(v => v.channelId === cid);
            pushCh(match?.channel || logoCache[cid]?.name || '', cid, match?.channelLogo || logoCache[cid]?.logo || '');
          });
        } catch (_) {}

        // 3) Any extra unique channels found in loaded videos that have logos
        (state.videos || []).forEach(v => {
          if (v.channel && (v.channelLogo || v.channelId)) {
            if (!seen.has(v.channelId || v.channel) && !seen.has(v.channel)) {
              pushCh(v.channel, v.channelId || '', v.channelLogo || '');
            }
          }
        });
        return list;
      };

      const renderAllLogosStripV31 = () => {
        const strip = document.getElementById('subsAvatarsStrip');
        const badge = document.getElementById('subsLogosCountBadge');
        if (!strip) return;
        const all = getAllSubChannelsList();
        if (badge) badge.textContent = all.length ? `(${all.length})` : '';
        if (!all.length) {
          strip.innerHTML = '<span class="text-xs t-muted">لا توجد اشتراكات بعد</span>';
          return;
        }
        strip.className = 'flex items-start gap-3 overflow-x-auto no-scrollbar pb-1';
        strip.innerHTML = all.map(ch => `
          <button type="button" data-open-ch-id="${escapeHtml(ch.channelId)}" data-open-ch-name="${escapeHtml(ch.name)}" class="shrink-0 flex flex-col items-center gap-1.5 w-16 group">
            <div class="w-12 h-12 rounded-full overflow-hidden border-2 border-[#B8965A]/50 bg-[#162238] flex items-center justify-center shadow-sm group-hover:border-[#C9A96E] transition-colors">
              ${ch.logo
                ? `<img src="${escapeHtml(ch.logo)}" class="w-full h-full object-cover" alt="${escapeHtml(ch.name)}" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline';" /><span style="display:none" class="text-xs font-bold text-[#C9A96E]">${escapeHtml((ch.name || 'YT').slice(0,2))}</span>`
                : `<span class="text-xs font-bold text-[#C9A96E]">${escapeHtml((ch.name || 'YT').slice(0,2))}</span>`}
            </div>
            <span class="text-[10px] t-secondary truncate w-full text-center leading-tight">${escapeHtml(ch.name)}</span>
          </button>
        `).join('');
      };

      const fetchMissingLogosBatched = async () => {
        const key = (state.ytApiKey || localStorage.getItem('wameed_yt_api_key') || localStorage.getItem('wameed_yt_api_key') || '').trim();
        if (!key) return;
        const missingIds = getAllSubChannelsList()
          .filter(ch => ch.channelId && !ch.logo)
          .map(ch => ch.channelId);
        if (!missingIds.length) return;
        let updated = false;
        for (let i = 0; i < missingIds.length; i += 50) {
          const chunk = missingIds.slice(i, i + 50);
          try {
            const url = `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${encodeURIComponent(chunk.join(','))}&key=${encodeURIComponent(key)}`;
            const res = await fetch(url);
            if (!res.ok) continue;
            const data = await res.json();
            (data.items || []).forEach(it => {
              const logo = it.snippet?.thumbnails?.medium?.url || it.snippet?.thumbnails?.default?.url || '';
              const name = it.snippet?.title || '';
              if (it.id && logo) {
                logoCache[it.id] = { logo, name, channelId: it.id };
                if (name) logoCache[name] = { logo, name, channelId: it.id };
                updated = true;
              }
            });
          } catch (_) {}
        }
        if (updated) {
          try { localStorage.setItem(LOGO_CACHE_KEY, JSON.stringify(logoCache)); } catch (_) {}
          renderAllLogosStripV31();
        }
      };

      // Expose globally and hook renderSubscriptions so ALL logos stay up-to-date every visit
      window.__wmRenderAllSubLogos = () => {
        renderAllLogosStripV31();
        fetchMissingLogosBatched();
      };
      if (typeof renderSubscriptions === 'function') {
        const _origRenderSubs = renderSubscriptions;
        renderSubscriptions = function(...args) {
          const r = _origRenderSubs.apply(this, args);
          setTimeout(() => window.__wmRenderAllSubLogos(), 10);
          return r;
        };
      }
      renderAllLogosStripV31();
      setTimeout(fetchMissingLogosBatched, 400);
    }


    function initWameedIdentityDocksV34() {
      if (window.__wameedV34Init) return;
      window.__wameedV34Init = true;

      const TARGET_IDS = ['homeQuickActionsDock', 'libTabsDock', 'subscribedChannelsBar', 'searchFilterPills'];
      const attachAll = () => {
        if (typeof attachV24Capsule !== 'function') return;
        TARGET_IDS.forEach(id => {
          const el = document.getElementById(id);
          if (!el || el.querySelectorAll(':scope > button').length < 2) return;
          attachV24Capsule(el, true);
          const lens = el.querySelector(':scope > .wm-v24-lens');
          const active = el.querySelector(':scope > button.active') || el.querySelector(':scope > button');
          if (lens && active) {
            const br = el.getBoundingClientRect();
            const tr = active.getBoundingClientRect();
            if (br.width > 0 && tr.width > 0) {
              lens.style.left = '0';
              lens.style.right = 'auto';
              const leftPx = Math.round(((tr.left - br.left) + el.scrollLeft) * 10) / 10;
              lens.style.width = `${Math.max(36, Math.round(tr.width * 10) / 10)}px`;
              lens.style.transform = `translate3d(${leftPx}px, 0, 0) scale(1, 1)`;
              lens.classList.add('ready');
            }
          }
          // Keep lens synced on click
          if (el.dataset.wmV34Click !== '1') {
            el.dataset.wmV34Click = '1';
            el.addEventListener('click', (e) => {
              const btn = e.target.closest('button');
              if (!btn || btn.parentElement !== el) return;
              Array.from(el.querySelectorAll(':scope > button')).forEach(b => b.classList.toggle('active', b === btn));
              requestAnimationFrame(() => {
                const l = el.querySelector(':scope > .wm-v24-lens');
                if (!l) return;
                const br = el.getBoundingClientRect();
                const tr = btn.getBoundingClientRect();
                if (br.width > 0 && tr.width > 0) {
                  l.style.left = '0';
                  l.style.right = 'auto';
                  const leftPx = Math.round(((tr.left - br.left) + el.scrollLeft) * 10) / 10;
                  l.style.width = `${Math.max(36, Math.round(tr.width * 10) / 10)}px`;
                  l.style.transform = `translate3d(${leftPx}px, 0, 0) scale(1, 1)`;
                  l.classList.add('ready');
                }
              });
            });
          }
        });
      };

      // Re-sync cleanly on view switches & dynamic renders (ZERO runaway MutationObserver)
      if (typeof setView === 'function') {
        const _origSV = setView;
        setView = function(...args) {
          const r = _origSV.apply(this, args);
          setTimeout(attachAll, 40);
          return r;
        };
      }
      if (typeof renderSubscriptions === 'function') {
        const _origRS = renderSubscriptions;
        renderSubscriptions = function(...args) {
          const r = _origRS.apply(this, args);
          setTimeout(attachAll, 40);
          return r;
        };
      }
      if (typeof renderSearchView === 'function') {
        const _origRSearch = renderSearchView;
        renderSearchView = function(...args) {
          const r = _origRSearch.apply(this, args);
          setTimeout(attachAll, 40);
          return r;
        };
      }

      attachAll();
      setTimeout(attachAll, 220);
      window.addEventListener('resize', () => setTimeout(attachAll, 80));
    }


    function initWameedLiquidPhysicsV35() {
      if (window.__wameedV35Init) return;
      window.__wameedV35Init = true;

      let activeBar = null;
      let activeLens = null;
      let lastX = 0;
      let lastT = 0;
      let velX = 0;
      let rafId = null;

      document.addEventListener('pointerdown', (e) => {
        const bar = e.target.closest('.wm-v24-capsule');
        if (!bar) return;
        const lens = bar.querySelector(':scope > .wm-v24-lens');
        if (!lens) return;
        activeBar = bar;
        activeLens = lens;
        lastX = e.clientX;
        lastT = performance.now();
        velX = 0;
      }, { passive: true });

      document.addEventListener('pointermove', (e) => {
        if (!activeBar || !activeLens || !activeLens.classList.contains('dragging')) return;
        const now = performance.now();
        const dt = Math.max(8, now - lastT);
        const rawVx = (e.clientX - lastX) / dt; // px/ms
        velX = velX * 0.55 + rawVx * 0.45; // smooth EMA filter
        lastX = e.clientX;
        lastT = now;

        const speed = Math.min(1.6, Math.abs(velX));
        const sx = (1.03 + speed * 0.14).toFixed(3);
        const sy = (1.08 - speed * 0.08).toFixed(3);
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          if (!activeLens || !activeLens.classList.contains('dragging')) return;
          const base = activeLens.style.transform || '';
          const m = base.match(/translate3d\([^)]+\)/);
          if (m) {
            activeLens.style.transform = `${m[0]} scale(${sx}, ${sy})`;
          }
        });
      }, { passive: true });

      const finish = () => {
        if (activeLens) {
          const m = (activeLens.style.transform || '').match(/translate3d\([^)]+\)/);
          if (m) activeLens.style.transform = `${m[0]} scale(1, 1)`;
        }
        activeBar = null;
        activeLens = null;
        velX = 0;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      };
      document.addEventListener('pointerup', finish, { passive: true });
      document.addEventListener('pointercancel', finish, { passive: true });
    }


    function initWameedV36GlassSelectAndCapsules() {
      if (window.__wameedV36Init) return;
      window.__wameedV36Init = true;

      // A) Custom Luxury Glass Select Picker replacing EVERY native <select> popup
      const modal = document.getElementById('wmGlassSelectModal');
      const titleEl = document.getElementById('wmGlassSelectTitle');
      const optsEl = document.getElementById('wmGlassSelectOptions');
      const closeBtn = document.getElementById('wmGlassSelectClose');
      let currentSelect = null;

      const closePicker = () => {
        modal?.classList.add('hidden');
        currentSelect = null;
      };
      closeBtn?.addEventListener('click', closePicker);
      modal?.addEventListener('click', (e) => { if (e.target === modal) closePicker(); });

      const openPicker = (sel) => {
        if (!modal || !optsEl || !sel) return;
        currentSelect = sel;
        const lbl = sel.closest('div')?.querySelector('label, span')?.textContent?.trim()
          || sel.getAttribute('aria-label')
          || 'اختر خياراً';
        if (titleEl) titleEl.textContent = lbl.replace(/:$/, '');
        const options = Array.from(sel.options);
        optsEl.innerHTML = options.map((opt, idx) => `
          <button type="button" data-gopt-idx="${idx}" class="wm-gopt ${opt.selected ? 'selected' : ''}">
            <span class="truncate">${escapeHtml(opt.textContent || opt.value)}</span>
            <span class="wm-gopt-radio"></span>
          </button>
        `).join('');
        optsEl.querySelectorAll('.wm-gopt').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-gopt-idx'));
            if (currentSelect && currentSelect.options[idx]) {
              currentSelect.selectedIndex = idx;
              currentSelect.value = currentSelect.options[idx].value;
              currentSelect.dispatchEvent(new Event('change', { bubbles: true }));
            }
            closePicker();
          });
        });
        modal.classList.remove('hidden');
        if (typeof refreshIcons === 'function') refreshIcons();
      };

      // Intercept mouse/pointer down on EVERY <select> so native gray Android dialog NEVER opens
      document.addEventListener('pointerdown', (e) => {
        const sel = e.target.closest('select');
        if (!sel || sel.disabled) return;
        e.preventDefault();
        e.stopPropagation();
        sel.blur();
        openPicker(sel);
      }, true);
      document.addEventListener('mousedown', (e) => {
        const sel = e.target.closest('select');
        if (!sel || sel.disabled) return;
        e.preventDefault();
      }, true);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closePicker();
      });

      // B) Attach WAMEED glass dock capsule + crystal droplet to History Filters, Study Tabs & Study Subject Chips
      const EXTRA_BARS = ['historyFilterChips', 'studyStudioTabs', 'studyQuickTopics'];
      const attachExtras = () => {
        if (typeof attachV24Capsule !== 'function') return;
        EXTRA_BARS.forEach(id => {
          const el = document.getElementById(id);
          if (!el || el.querySelectorAll(':scope > button').length < 2) return;
          if (!el.querySelector(':scope > button.active')) {
            el.querySelector(':scope > button')?.classList.add('active');
          }
          attachV24Capsule(el, true);
          const lens = el.querySelector(':scope > .wm-v24-lens');
          const active = el.querySelector(':scope > button.active') || el.querySelector(':scope > button');
          if (lens && active) {
            const br = el.getBoundingClientRect();
            const tr = active.getBoundingClientRect();
            if (br.width > 0 && tr.width > 0) {
              lens.style.left = '0';
              lens.style.right = 'auto';
              const leftPx = Math.round(((tr.left - br.left) + el.scrollLeft) * 10) / 10;
              lens.style.width = `${Math.max(36, Math.round(tr.width * 10) / 10)}px`;
              lens.style.transform = `translate3d(${leftPx}px, 0, 0) scale(1, 1)`;
              lens.classList.add('ready');
            }
          }
          if (el.dataset.wmV36Click !== '1') {
            el.dataset.wmV36Click = '1';
            el.addEventListener('click', (e) => {
              const btn = e.target.closest('button');
              if (!btn || btn.parentElement !== el) return;
              Array.from(el.querySelectorAll(':scope > button')).forEach(b => b.classList.toggle('active', b === btn));
              requestAnimationFrame(() => {
                const l = el.querySelector(':scope > .wm-v24-lens');
                if (!l) return;
                const br = el.getBoundingClientRect();
                const tr = btn.getBoundingClientRect();
                if (br.width > 0 && tr.width > 0) {
                  l.style.left = '0';
                  l.style.right = 'auto';
                  const leftPx = Math.round(((tr.left - br.left) + el.scrollLeft) * 10) / 10;
                  l.style.width = `${Math.max(36, Math.round(tr.width * 10) / 10)}px`;
                  l.style.transform = `translate3d(${leftPx}px, 0, 0) scale(1, 1)`;
                  l.classList.add('ready');
                }
              });
            });
          }
        });
      };

      // Re-sync cleanly whenever Study Studio or Full History modal opens
      ['openStudyStudioBtn', 'youStudyProgressBtn', 'openFullHistoryBtn', 'youHistoryViewAllBtn', 'youHistoryHeaderBtn'].forEach(id => {
        document.getElementById(id)?.addEventListener('click', () => {
          setTimeout(attachExtras, 60);
          setTimeout(attachExtras, 220);
        });
      });

      attachExtras();
      setTimeout(attachExtras, 300);
    }


    function initWameedV37ModalGuards() {
      if (window.__wameedV37Init) return;
      window.__wameedV37Init = true;

      const GUARDED_IDS = ['studyStudioModal', 'commandPaletteModal', 'fullHistoryModal', 'accountProfileModal', 'wmGlassSelectModal'];
      const openTimes = new WeakMap();

      // Track exact timestamp when any modal becomes visible
      GUARDED_IDS.forEach(id => {
        const modal = document.getElementById(id);
        if (!modal) return;
        const obs = new MutationObserver(() => {
          if (!modal.classList.contains('hidden')) {
            openTimes.set(modal, performance.now());
          }
        });
        obs.observe(modal, { attributes: true, attributeFilter: ['class'] });

        // Capture-phase guard: block accidental backdrop click within first 320ms of opening
        modal.addEventListener('click', (e) => {
          if (e.target !== modal) return;
          const openedAt = openTimes.get(modal) || 0;
          if (performance.now() - openedAt < 320) {
            e.stopImmediatePropagation();
            e.preventDefault();
          }
        }, true);
      });

      // Prevent pointerdown on #openStudyStudioBtn inside #homeQuickActionsDock from leaking a synthetic click onto backdrop
      ['openStudyStudioBtn', 'openSmartAiHubBtn', 'openFullHistoryBtn', 'libOpenAccountBtn'].forEach(id => {
        document.getElementById(id)?.addEventListener('click', (e) => {
          e.stopPropagation();
        });
      });
    }

    const _origRenderHomeFeed = renderHomeFeed;
    renderHomeFeed = function () {
      _origRenderHomeFeed();
      renderContinueWatching();
    };

    window.addEventListener('DOMContentLoaded', () => {
      initShortsAndOAuth();
      initWameedPowerPack();
      initRealYouTubeV3();
      initWameedFlagshipV4();
      initWameedEngineeringV5();
      initWameedYouTubeParityV6();
      initWameedYouTubeMatchV7();
      initWameedYouTubeCompleteV8();
      initWameedFramedCategoryDockV9();
      initWameedTopCatLensV10();
      initWameedTopCatDragV11();
      initWameedExactDropletDragV12();
      initWameedUniversalWaterLensV13();
      initWameedWaterLensPolishV14();
      initWameedSettingsOverhaulV15();
      initWameedButtonSettingsV16();
      initWameedUnifiedSettingsV22();
      initWameedRealFunctionalityV23();
      initWameedPlayerCapsulesV24();
      initWameedGlobalPolishV25();
      initWameedBugfixesV26();
      initWameedV31AccountAndSubs();
      initWameedIdentityDocksV34();
      initWameedLiquidPhysicsV35();
      initWameedV36GlassSelectAndCapsules();
      initWameedV37ModalGuards();
      loadPrefs();
      document.documentElement.classList.toggle('wm-shorts-blocked', Boolean(state.blockShorts));
      bindEvents();
      initGlobalWaterPhysics();
      initWaterDock();
      initPlayerGestures();
      renderAll(false);
    });

;
(function initWameedV43PolishedFeatures() {
      if (window.__wameedV43Init) return;
      window.__wameedV43Init = true;

      const BM_KEY = 'wameed_ts_bookmarks_v1';
      let hubFilter = 'all'; // 'all' | 'current' | 'notes'
      let afInterval = null, afStartAt = 0;

      const loadBms = () => {
        try { return JSON.parse(localStorage.getItem(BM_KEY) || '{}') || {}; } catch (_) { return {}; }
      };
      const saveBms = (obj) => {
        try { localStorage.setItem(BM_KEY, JSON.stringify(obj)); } catch (_) {}
      };
      const fmtTs = (s) => {
        const sec = Math.max(0, Math.floor(Number(s) || 0));
        const m = Math.floor(sec / 60), r = sec % 60;
        const h = Math.floor(m / 60), rm = m % 60;
        return h > 0 ? `${h}:${String(rm).padStart(2,'0')}:${String(r).padStart(2,'0')}` : `${rm}:${String(r).padStart(2,'0')}`;
      };
      const esc = (s) => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      const ico = (n, c = 'wm-ico-gold') => (typeof window.wmIcon === 'function' ? window.wmIcon(n, c) : '');

      function getVideoObj(vidId) {
        const list = (window.state && Array.isArray(state.videos)) ? state.videos : [];
        return list.find(x => x.id === vidId) || null;
      }
      function getVideoTitle(vidId) {
        const v = getVideoObj(vidId);
        return v ? (v.titleAr || v.titleEn || vidId) : (vidId || 'فيديو');
      }
      function getCurrentTimeSafe() {
        try {
          if (window.ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
            return Math.floor(ytPlayer.getCurrentTime() || 0);
          }
        } catch (_) {}
        return 0;
      }

      // Build Markdown notes string (for Copy or File Export)
      function buildMarkdown(onlyVidId = null) {
        const all = loadBms();
        const vids = onlyVidId ? [onlyVidId] : Object.keys(all);
        const lines = ['# ملاحظات ولحظات وَمِيض (WAMEED)', ''];
        let total = 0;
        vids.forEach(vidId => {
          const items = Array.isArray(all[vidId]) ? all[vidId] : [];
          if (!items.length) return;
          lines.push(`## ${getVideoTitle(vidId)}`);
          items.forEach(bm => {
            total++;
            const note = bm.label ? ` — ${bm.label}` : '';
            lines.push(`- [${fmtTs(bm.sec)}](https://www.youtube.com/watch?v=${vidId}&t=${Math.floor(bm.sec || 0)}s)${note}`);
          });
          lines.push('');
        });
        return { md: lines.join('\n'), total };
      }

      function copyMarkdown(onlyVidId = null) {
        const { md, total } = buildMarkdown(onlyVidId);
        if (!total) {
          if (typeof showToast === 'function') showToast('لا توجد لحظات محفوظة للنسخ بعد');
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(md).then(() => {
            if (typeof showToast === 'function') showToast(`تم نسخ ${total} لحظة إلى الحافظة`);
          }).catch(() => {
            if (typeof showToast === 'function') showToast('تعذر النسخ التلقائي — استخدم زر تصدير');
          });
        } else {
          if (typeof showToast === 'function') showToast('استخدم زر تصدير لتحميل الملف');
        }
      }

      function exportMomentsMarkdown(onlyVidId = null) {
        const { md, total } = buildMarkdown(onlyVidId);
        if (!total) {
          if (typeof showToast === 'function') showToast('لا توجد لحظات محفوظة للتصدير بعد');
          return;
        }
        try {
          const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = onlyVidId ? `wameed-notes-${onlyVidId}.md` : 'wameed-all-moments.md';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          if (typeof showToast === 'function') showToast(`تم تصدير ${total} لحظة بصيغة Markdown`);
        } catch (_) {
          copyMarkdown(onlyVidId);
        }
      }

      // Feature 2: Upgraded Audio Focus Studio Overlay
      function ensureAudioFocusOverlay() {
        const stage = document.getElementById('playerStage');
        if (!stage) return null;
        let ov = document.getElementById('wmAudioFocusOverlay');
        if (!ov) {
          ov = document.createElement('div');
          ov.id = 'wmAudioFocusOverlay';
          ov.innerHTML = `
            <div class="wm-af-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
            <div id="wmAfTitle" class="text-xs sm:text-sm font-bold t-primary max-w-[85%] truncate">وضع التركيز الصوتي</div>
            <div id="wmAfTimerText" class="text-[11px]" style="color:#F3DCA8;">جلسة تركيز: 0:00</div>
            <div class="wm-af-actions">
              <button type="button" id="wmAfBookmarkBtn" class="wm-bm-chip primary">${ico('bookmark','wm-ico-gold')} <span>حفظ لحظة</span></button>
              <button type="button" id="wmAfExitBtn" class="wm-bm-chip">${ico('play','wm-ico-gold')} <span>إظهار الفيديو</span></button>
            </div>
          `;
          stage.appendChild(ov);
          ov.querySelector('#wmAfBookmarkBtn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            addBookmark('');
          });
          ov.querySelector('#wmAfExitBtn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleAudioFocusMode();
          });
        }
        const vidId = (window.state && state.currentVideoId) || '';
        const tEl = ov.querySelector('#wmAfTitle');
        if (tEl && vidId) tEl.textContent = getVideoTitle(vidId);
        return ov;
      }

      function toggleAudioFocusMode() {
        const stage = document.getElementById('playerStage');
        if (!stage) return;
        ensureAudioFocusOverlay();
        const active = stage.classList.toggle('wm-audio-focus');
        const btn = document.getElementById('wmAudioFocusBtn');
        if (btn) btn.classList.toggle('active', active);
        if (afInterval) { clearInterval(afInterval); afInterval = null; }
        if (active) {
          afStartAt = Date.now();
          const updateAf = () => {
            const el = document.getElementById('wmAfTimerText');
            if (!el) return;
            const elapsed = Math.floor((Date.now() - afStartAt) / 1000);
            el.textContent = `جلسة تركيز: ${fmtTs(elapsed)}`;
          };
          updateAf();
          afInterval = setInterval(updateAf, 1000);
          if (typeof showToast === 'function') showToast('تم تفعيل وضع التركيز الصوتي');
        } else {
          if (typeof showToast === 'function') showToast('تم إظهار الفيديو');
        }
      }
      window.wmToggleAudioFocus = toggleAudioFocusMode;

      // Core bookmark save helper
      function addBookmark(noteText = '') {
        const vidId = (window.state && state.currentVideoId) || '';
        if (!vidId) {
          if (typeof showToast === 'function') showToast('افتح فيديو أولاً لحفظ اللحظة');
          return;
        }
        const sec = getCurrentTimeSafe();
        const map = loadBms();
        if (!Array.isArray(map[vidId])) map[vidId] = [];
        map[vidId].push({ sec, label: String(noteText || '').trim(), createdAt: Date.now() });
        map[vidId].sort((a, b) => a.sec - b.sec);
        if (map[vidId].length > 40) map[vidId] = map[vidId].slice(-40);
        saveBms(map);
        renderBookmarkBar();
        if (typeof showToast === 'function') {
          showToast(noteText ? `تم حفظ اللحظة مع الملاحظة عند ${fmtTs(sec)}` : `تم حفظ اللحظة عند ${fmtTs(sec)}`);
        }
      }
      window.wmAddTimestampBookmark = () => addBookmark('');

      // Feature 1: Polished Layered #wmBookmarkBar
      function ensureBookmarkBar() {
        const stage = document.getElementById('playerStage');
        if (!stage || !stage.parentElement) return null;
        let bar = document.getElementById('wmBookmarkBar');
        if (!bar) {
          bar = document.createElement('div');
          bar.id = 'wmBookmarkBar';
          bar.setAttribute('aria-label', 'علامات زمنية وملاحظات الفيديو');
          stage.insertAdjacentElement('afterend', bar);
        }
        return bar;
      }

      function renderBookmarkBar() {
        const bar = ensureBookmarkBar();
        if (!bar) return;
        const vidId = (window.state && state.currentVideoId) || '';
        const all = loadBms();
        const list = (vidId && Array.isArray(all[vidId])) ? all[vidId] : [];
        const isAf = document.getElementById('playerStage')?.classList.contains('wm-audio-focus');

        const chips = list.map((bm, idx) =>
          `<span class="wm-bm-chip" data-bm-sec="${Number(bm.sec)||0}" title="${esc(bm.label || 'انقر للانتقال')}">
            ${ico('play','wm-ico-gold')}
            <span>${fmtTs(bm.sec)}</span>
            ${bm.label ? `<span class="opacity-85 font-normal">${esc(bm.label.slice(0,24))}</span>` : ''}
            <button type="button" class="wm-bm-del" data-bm-del="${idx}" aria-label="حذف">×</button>
          </span>`
        ).join('');

        bar.innerHTML = `
          <div class="wm-bm-top-row">
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" id="wmAddBookmarkBtn" class="wm-bm-chip primary">${ico('bookmark','wm-ico-gold')} <span>حفظ اللحظة</span></button>
              <button type="button" id="wmAudioFocusBtn" class="wm-bm-chip ${isAf ? 'active' : ''}">${ico('volumeX','wm-ico-gold')} <span>تركيز صوتي</span></button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" id="wmCopyVidMdBtn" class="wm-bm-chip" title="نسخ الملاحظات">${ico('link','wm-ico-gold')} <span>نسخ</span></button>
              <button type="button" id="wmExportVidMdBtn" class="wm-bm-chip" title="تصدير Markdown">${ico('save','wm-ico-gold')} <span>تصدير MD</span></button>
              <button type="button" id="wmOpenHubBtn" class="wm-bm-chip">${ico('folder','wm-ico-gold')} <span>كل اللحظات</span></button>
            </div>
          </div>
          <div id="wmBmNoteRow">
            <input id="wmBmNoteInput" type="text" maxlength="90" placeholder="أضف ملاحظة قصيرة للّحظة الحالية ثم اضغط Enter..." />
            <button type="button" id="wmSaveNoteBmBtn" class="wm-bm-chip primary shrink-0">${ico('plus','wm-ico-gold')} <span>حفظ</span></button>
          </div>
          <div class="wm-bm-chips-row">
            ${chips || '<span class="text-[11px] t-muted">لا توجد لحظات محفوظة لهذا الفيديو بعد — اضغط «حفظ اللحظة» أو حرف B</span>'}
          </div>
        `;

        bar.querySelector('#wmAddBookmarkBtn')?.addEventListener('click', () => addBookmark(''));
        bar.querySelector('#wmAudioFocusBtn')?.addEventListener('click', toggleAudioFocusMode);
        bar.querySelector('#wmCopyVidMdBtn')?.addEventListener('click', () => copyMarkdown(vidId || null));
        bar.querySelector('#wmExportVidMdBtn')?.addEventListener('click', () => exportMomentsMarkdown(vidId || null));
        bar.querySelector('#wmOpenHubBtn')?.addEventListener('click', () => window.wmOpenMomentsHub());

        const noteInput = bar.querySelector('#wmBmNoteInput');
        const commitNote = () => {
          const val = (noteInput?.value || '').trim();
          addBookmark(val);
        };
        bar.querySelector('#wmSaveNoteBmBtn')?.addEventListener('click', commitNote);
        noteInput?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); commitNote(); }
        });

        bar.querySelectorAll('[data-bm-sec]').forEach(el => {
          el.addEventListener('click', (e) => {
            if (e.target.closest('.wm-bm-del')) return;
            const sec = Number(el.dataset.bmSec) || 0;
            try { if (window.ytPlayer && typeof ytPlayer.seekTo === 'function') ytPlayer.seekTo(sec, true); } catch (_) {}
            if (typeof showToast === 'function') showToast(`الانتقال إلى ${fmtTs(sec)}`);
          });
        });
        bar.querySelectorAll('[data-bm-del]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = Number(btn.dataset.bmDel);
            if (!vidId) return;
            const map = loadBms();
            if (Array.isArray(map[vidId])) {
              map[vidId].splice(idx, 1);
              saveBms(map);
              renderBookmarkBar();
            }
          });
        });
      }
      window.wmRenderBookmarkBar = renderBookmarkBar;

      // Feature 3: Upgraded Global Moments & Notes Hub Modal
      function ensureMomentsHub() {
        let modal = document.getElementById('wmMomentsHubModal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'wmMomentsHubModal';
        modal.innerHTML = `
          <div id="wmMomentsHubCard" role="dialog" aria-modal="true" aria-label="مركز اللحظات والملاحظات">
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-2">
                ${ico('bookmark', 'wm-ico-gold')}
                <div>
                  <div class="text-sm font-bold t-primary">مركز اللحظات والملاحظات</div>
                  <div id="wmHubCount" class="text-[11px] t-muted">كل العلامات الزمنية عبر جميع الفيديوهات</div>
                </div>
              </div>
              <button type="button" id="wmHubCloseBtn" class="water-pill w-8 h-8 flex items-center justify-center" aria-label="إغلاق">×</button>
            </div>
            <div class="flex flex-wrap gap-2 mb-2.5">
              <input id="wmHubSearchInput" type="search" placeholder="ابحث في الملاحظات أو العناوين..." class="flex-1 min-w-[180px] rounded-full px-3.5 py-2 text-xs t-primary bg-black/30 border border-[#D6B87E]/30 outline-none focus:border-[#D6B87E]/70" />
              <button type="button" id="wmHubCopyAllBtn" class="wm-bm-chip shrink-0">${ico('link', 'wm-ico-gold')} <span>نسخ الكل</span></button>
              <button type="button" id="wmHubExportAllBtn" class="wm-bm-chip primary shrink-0">${ico('save', 'wm-ico-gold')} <span>تصدير MD</span></button>
            </div>
            <div class="wm-hub-filters">
              <button type="button" class="wm-bm-chip active" data-hub-filter="all">الكل</button>
              <button type="button" class="wm-bm-chip" data-hub-filter="current">هذا الفيديو</button>
              <button type="button" class="wm-bm-chip" data-hub-filter="notes">بملاحظات فقط</button>
            </div>
            <div id="wmHubList" class="space-y-2"></div>
          </div>
        `;
        document.body.appendChild(modal);

        let openedAt = 0;
        modal.addEventListener('click', (e) => {
          if (e.target === modal && Date.now() - openedAt > 300) modal.classList.remove('open');
        });
        modal.querySelector('#wmHubCloseBtn').addEventListener('click', () => modal.classList.remove('open'));
        modal.querySelector('#wmHubSearchInput').addEventListener('input', renderMomentsHubList);
        modal.querySelector('#wmHubCopyAllBtn').addEventListener('click', () => copyMarkdown(null));
        modal.querySelector('#wmHubExportAllBtn').addEventListener('click', () => exportMomentsMarkdown(null));
        modal.querySelectorAll('[data-hub-filter]').forEach(btn => {
          btn.addEventListener('click', () => {
            hubFilter = btn.dataset.hubFilter || 'all';
            modal.querySelectorAll('[data-hub-filter]').forEach(b => b.classList.toggle('active', b === btn));
            renderMomentsHubList();
          });
        });
        modal._markOpened = () => { openedAt = Date.now(); };
        return modal;
      }

      function renderMomentsHubList() {
        const modal = ensureMomentsHub();
        const listEl = modal.querySelector('#wmHubList');
        const countEl = modal.querySelector('#wmHubCount');
        const q = (modal.querySelector('#wmHubSearchInput').value || '').trim().toLowerCase();
        const curVid = (window.state && state.currentVideoId) || '';
        const all = loadBms();
        const flat = [];
        Object.keys(all).forEach(vidId => {
          if (hubFilter === 'current' && vidId !== curVid) return;
          const title = getVideoTitle(vidId);
          (all[vidId] || []).forEach((bm, idx) => {
            if (hubFilter === 'notes' && !String(bm.label || '').trim()) return;
            const hay = `${title} ${bm.label || ''} ${fmtTs(bm.sec)}`.toLowerCase();
            if (!q || hay.includes(q)) {
              flat.push({ vidId, title, sec: Number(bm.sec) || 0, label: bm.label || '', idx, createdAt: bm.createdAt || 0 });
            }
          });
        });
        flat.sort((a, b) => (b.createdAt - a.createdAt) || (a.sec - b.sec));
        if (countEl) countEl.textContent = `${flat.length} لحظة معروضة`;
        if (!flat.length) {
          listEl.innerHTML = `<div class="text-center py-8 text-xs t-muted">لا توجد لحظات مطابقة لهذا الفلتر.</div>`;
          return;
        }
        listEl.innerHTML = flat.map(item => `
          <div class="wm-hub-item" data-hub-vid="${esc(item.vidId)}" data-hub-sec="${item.sec}">
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold t-primary truncate">${esc(item.title)}</div>
              <div class="text-[11px] t-muted truncate mt-0.5">${item.label ? esc(item.label) : 'بدون ملاحظة نصية'}</div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="wm-bm-chip">${ico('play','wm-ico-gold')} ${fmtTs(item.sec)}</span>
              <button type="button" class="wm-bm-del" data-hub-del-vid="${esc(item.vidId)}" data-hub-del-idx="${item.idx}" aria-label="حذف">×</button>
            </div>
          </div>
        `).join('');

        listEl.querySelectorAll('[data-hub-del-vid]').forEach(del => {
          del.addEventListener('click', (e) => {
            e.stopPropagation();
            const v = del.dataset.hubDelVid;
            const idx = Number(del.dataset.hubDelIdx);
            const map = loadBms();
            if (Array.isArray(map[v])) {
              map[v].splice(idx, 1);
              saveBms(map);
              renderMomentsHubList();
              renderBookmarkBar();
            }
          });
        });
        listEl.querySelectorAll('.wm-hub-item').forEach(row => {
          row.addEventListener('click', (e) => {
            if (e.target.closest('[data-hub-del-vid]')) return;
            const vidId = row.dataset.hubVid;
            const sec = Number(row.dataset.hubSec) || 0;
            modal.classList.remove('open');
            if (typeof window.playVideo === 'function') window.playVideo(vidId, true);
            setTimeout(() => {
              try { if (window.ytPlayer && typeof ytPlayer.seekTo === 'function') ytPlayer.seekTo(sec, true); } catch (_) {}
              if (typeof showToast === 'function') showToast(`الانتقال إلى ${fmtTs(sec)}`);
            }, 650);
          });
        });
      }

      window.wmOpenMomentsHub = function() {
        const modal = ensureMomentsHub();
        modal._markOpened();
        modal.classList.add('open');
        renderMomentsHubList();
      };

      // Re-sync title & bar whenever a new video plays
      const origPlayVideo = window.playVideo;
      if (typeof origPlayVideo === 'function') {
        window.playVideo = function(videoId, openWatch = true) {
          const out = origPlayVideo.apply(this, arguments);
          setTimeout(() => { ensureAudioFocusOverlay(); renderBookmarkBar(); }, 150);
          return out;
        };
      }
      setTimeout(() => { ensureAudioFocusOverlay(); renderBookmarkBar(); }, 700);
    })();

;
(function initWameedV44IdentitySync() {
      if (window.__wameedV44Init) return;
      window.__wameedV44Init = true;

      function attachCrystalCapsule(el) {
        if (!el) return;
        el.classList.add('wm-v24-capsule', 'wm-v24-compact');
        if (typeof window.attachV24Capsule === 'function' && el.dataset.wmV24Attached !== '1') {
          window.attachV24Capsule(el);
        }
        // Lightweight fallback sliding crystal droplet lens if attachV24Capsule wasn't exposed globally
        if (!el.querySelector(':scope > .wm-v24-lens')) {
          const lens = document.createElement('div');
          lens.className = 'wm-v24-lens';
          lens.setAttribute('aria-hidden', 'true');
          el.insertBefore(lens, el.firstChild);
        }
        const place = (target) => {
          const lens = el.querySelector(':scope > .wm-v24-lens');
          const btns = Array.from(el.querySelectorAll(':scope > button'));
          const active = target || btns.find(b => b.classList.contains('active')) || btns[0];
          if (!lens || !active) return;
          const br = el.getBoundingClientRect();
          const tr = active.getBoundingClientRect();
          if (br.width <= 0 || tr.width <= 0) return;
          const leftPx = Math.round(((tr.left - br.left) + el.scrollLeft) * 10) / 10;
          lens.style.width = `${Math.max(36, Math.round(tr.width * 10) / 10)}px`;
          lens.style.transform = `translate3d(${leftPx}px, 0, 0) scale(1, 1)`;
          lens.classList.add('ready');
        };
        if (el.dataset.wmV44Bound !== '1') {
          el.dataset.wmV44Bound = '1';
          el.addEventListener('click', (e) => {
            const b = e.target.closest('button');
            if (b && b.parentElement === el) {
              el.querySelectorAll(':scope > button').forEach(x => x.classList.toggle('active', x === b));
              requestAnimationFrame(() => place(b));
            }
          });
          window.addEventListener('resize', () => requestAnimationFrame(() => place()), { passive: true });
        }
        requestAnimationFrame(() => place());
        setTimeout(() => place(), 140);
      }

      function upgradeV43ToIdentity() {
        // 1. Convert #wmBookmarkBar action buttons into one unified WAMEED crystal-glass capsule dock
        const bar = document.getElementById('wmBookmarkBar');
        if (bar) {
          const topRow = bar.querySelector('.wm-bm-top-row');
          if (topRow && !topRow.querySelector('#wmBmActionDock')) {
            const btns = Array.from(topRow.querySelectorAll('button'));
            const dock = document.createElement('div');
            dock.id = 'wmBmActionDock';
            btns.forEach((b, i) => {
              b.classList.remove('primary');
              if (i === 0 && !btns.some(x => x.classList.contains('active'))) b.classList.add('active');
              dock.appendChild(b);
            });
            topRow.innerHTML = '';
            topRow.appendChild(dock);
            attachCrystalCapsule(dock);
          } else {
            const existingDock = bar.querySelector('#wmBmActionDock');
            if (existingDock) attachCrystalCapsule(existingDock);
          }
        }

        // 2. Wrap #wmAudioFocusOverlay content inside a crystal glass studio pill
        const af = document.getElementById('wmAudioFocusOverlay');
        if (af && !af.querySelector('.wm-af-studio-pill')) {
          const pill = document.createElement('div');
          pill.className = 'wm-af-studio-pill';
          while (af.firstChild) pill.appendChild(af.firstChild);
          af.appendChild(pill);
        }

        // 3. Upgrade #wmMomentsHubModal filter row to true sliding crystal-droplet capsule
        const modal = document.getElementById('wmMomentsHubModal');
        if (modal) {
          const fRow = modal.querySelector('.wm-hub-filters');
          if (fRow) {
            fRow.id = 'wmHubFilterDock';
            attachCrystalCapsule(fRow);
          }
        }
      }

      // Hook bookmark bar render & moments hub open
      const origRenderBm = window.wmRenderBookmarkBar;
      if (typeof origRenderBm === 'function') {
        window.wmRenderBookmarkBar = function() {
          const out = origRenderBm.apply(this, arguments);
          upgradeV43ToIdentity();
          return out;
        };
      }
      const origOpenHub = window.wmOpenMomentsHub;
      if (typeof origOpenHub === 'function') {
        window.wmOpenMomentsHub = function() {
          const out = origOpenHub.apply(this, arguments);
          setTimeout(upgradeV43ToIdentity, 40);
          return out;
        };
      }
      setTimeout(upgradeV43ToIdentity, 800);
    })();

;
(function initWameedV46PolishedRegion() {
      if (window.__wameedV46Init) return;
      window.__wameedV46Init = true;

      const MODE_KEY = 'wameed_region_mode';
      const REGION_KEY = 'wameed_region';
      const SOURCE_KEY = 'wameed_region_source';

      const REGION_NAMES = {
        SA: 'المملكة العربية السعودية', AE: 'الإمارات العربية المتحدة', KW: 'الكويت',
        QA: 'قطر', BH: 'البحرين', OM: 'سلطنة عُمان',
        JO: 'الأردن', IQ: 'العراق', EG: 'مصر', MA: 'المغرب', DZ: 'الجزائر', TN: 'تونس',
        LB: 'لبنان', YE: 'اليمن', SD: 'السودان', LY: 'ليبيا', PS: 'فلسطين',
        US: 'الولايات المتحدة', GB: 'بريطانيا', CA: 'كندا', AU: 'أستراليا',
        TR: 'تركيا', DE: 'ألمانيا', FR: 'فرنسا', ES: 'إسبانيا', IT: 'إيطاليا', NL: 'هولندا',
        JP: 'اليابان', KR: 'كوريا الجنوبية', IN: 'الهند', PK: 'باكستان', MY: 'ماليزيا', ID: 'إندونيسيا'
      };

      const SOURCE_LABELS = {
        network: 'الشبكة',
        tz: 'المنطقة الزمنية',
        locale: 'لغة الجهاز',
        manual: 'اختيار يدوي',
        default: 'افتراضي'
      };

      const TZ_TO_CC = {
        'Asia/Riyadh': 'SA', 'Asia/Dubai': 'AE', 'Asia/Kuwait': 'KW', 'Asia/Qatar': 'QA',
        'Asia/Bahrain': 'BH', 'Asia/Muscat': 'OM', 'Asia/Amman': 'JO', 'Asia/Baghdad': 'IQ',
        'Africa/Cairo': 'EG', 'Africa/Casablanca': 'MA', 'Africa/Algiers': 'DZ', 'Africa/Tunis': 'TN',
        'Asia/Beirut': 'LB', 'Asia/Damascus': 'SY', 'Asia/Aden': 'YE', 'Africa/Khartoum': 'SD',
        'Africa/Tripoli': 'LY', 'Asia/Gaza': 'PS', 'Asia/Hebron': 'PS',
        'Europe/London': 'GB', 'Europe/Istanbul': 'TR', 'Europe/Berlin': 'DE', 'Europe/Paris': 'FR',
        'Europe/Madrid': 'ES', 'Europe/Rome': 'IT', 'Europe/Amsterdam': 'NL',
        'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR', 'Asia/Kolkata': 'IN', 'Asia/Karachi': 'PK',
        'Asia/Kuala_Lumpur': 'MY', 'Asia/Jakarta': 'ID', 'Australia/Sydney': 'AU',
        'America/Toronto': 'CA', 'America/Vancouver': 'CA',
        'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US'
      };

      const pinSvg = '<span class="wm-ico wm-ico-gold" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>';
      const refSvg = '<span class="wm-ico wm-ico-gold" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg></span>';

      function detectByTimezoneAndLocale() {
        try {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
          if (TZ_TO_CC[tz]) return { code: TZ_TO_CC[tz], source: 'tz' };
          if (tz.startsWith('America/')) return { code: 'US', source: 'tz' };
        } catch (_) {}
        try {
          const langs = Array.isArray(navigator.languages) && navigator.languages.length
            ? navigator.languages : [navigator.language || ''];
          for (const l of langs) {
            const parts = String(l).split(/[-_]/);
            if (parts.length >= 2) {
              const cc = parts[1].toUpperCase();
              if (/^[A-Z]{2}$/.test(cc) && REGION_NAMES[cc]) return { code: cc, source: 'locale' };
            }
          }
        } catch (_) {}
        return { code: 'SA', source: 'default' };
      }

      function populateFullSelect(sel, activeCode) {
        if (!sel || sel.dataset.wmV46Populated === '1') return;
        sel.dataset.wmV46Populated = '1';
        sel.innerHTML = Object.entries(REGION_NAMES)
          .map(([cc, name]) => `<option value="${cc}"${cc === activeCode ? ' selected' : ''}>${name} (${cc})</option>`)
          .join('');
      }

      function syncRegionUI(code, mode, source) {
        const name = REGION_NAMES[code] || code;
        const srcLabel = SOURCE_LABELS[source] || source;
        document.querySelectorAll('#ytRegionSelect').forEach(sel => {
          populateFullSelect(sel, code);
          if (!Array.from(sel.options).some(o => o.value === code)) {
            const opt = document.createElement('option');
            opt.value = code; opt.textContent = `${name} (${code})`;
            sel.appendChild(opt);
          }
          sel.value = code;
        });
        document.querySelectorAll('[data-set-region]').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.setRegion === code);
        });
        document.querySelectorAll('.wm-region-status-text').forEach(el => {
          el.innerHTML = `<span class="wm-region-live-dot ${mode === 'manual' ? 'manual' : ''}"></span><strong>${window.wmSafeEsc(name)} (${window.wmSafeEsc(code)})</strong> • ${mode === 'auto' ? 'تلقائي' : 'يدوي'} (${srcLabel})`;
        });
        document.querySelectorAll('.wm-region-auto-toggle').forEach(btn => {
          btn.classList.toggle('active', mode === 'auto');
        });
        document.querySelectorAll('.wm-region-manual-toggle').forEach(btn => {
          btn.classList.toggle('active', mode === 'manual');
        });
      }

      function applyRegion(cc, mode = 'auto', source = 'tz', notify = false) {
        const code = String(cc || 'SA').toUpperCase().slice(0, 2);
        if (!/^[A-Z]{2}$/.test(code)) return code;
        try {
          if (window.state) state.regionCode = code;
          localStorage.setItem(REGION_KEY, code);
          localStorage.setItem(MODE_KEY, mode);
          localStorage.setItem(SOURCE_KEY, source);
          if (notify && typeof savePrefs === 'function') savePrefs();
        } catch (_) {}
        syncRegionUI(code, mode, source);
        if (notify && typeof showToast === 'function') {
          showToast(`تم ضبط الموقع الجغرافي: ${REGION_NAMES[code] || code} (${code})`);
        }
        return code;
      }

      window.wmDetectRegionAuto = async function(tryNetwork = true, notify = true) {
        const localDet = detectByTimezoneAndLocale();
        let best = localDet.code;
        let src = localDet.source;

        if (tryNetwork && typeof fetch === 'function') {
          // Primary free lookup: ipapi.co
          try {
            const c1 = new AbortController();
            const t1 = setTimeout(() => c1.abort(), 3000);
            const r1 = await fetch('https://ipapi.co/country/', { signal: c1.signal });
            clearTimeout(t1);
            if (r1.ok) {
              const cc = (await r1.text()).trim().toUpperCase();
              if (/^[A-Z]{2}$/.test(cc)) { best = cc; src = 'network'; }
            }
          } catch (_) {}

          // Secondary free fallback: api.country.is
          if (src !== 'network') {
            try {
              const c2 = new AbortController();
              const t2 = setTimeout(() => c2.abort(), 3000);
              const r2 = await fetch('https://api.country.is/', { signal: c2.signal });
              clearTimeout(t2);
              if (r2.ok) {
                const j = await r2.json();
                const cc = String((j && j.country) || '').trim().toUpperCase();
                if (/^[A-Z]{2}$/.test(cc)) { best = cc; src = 'network'; }
              }
            } catch (_) {}
          }
        }

        const code = applyRegion(best, 'auto', src, notify);
        if (notify) window.dispatchEvent(new CustomEvent('wameed:refresh-feed'));
        return code;
      };

      document.addEventListener('change', (e) => {
        if (e.target && e.target.id === 'ytRegionSelect') {
          applyRegion(e.target.value, 'manual', 'manual', true);
        }
      }, true);
      document.addEventListener('click', (e) => {
        const rb = e.target && e.target.closest && e.target.closest('[data-set-region]');
        if (rb) {
          setTimeout(() => applyRegion(rb.dataset.setRegion, 'manual', 'manual', true), 20);
        }
      }, true);

      function injectRegionCards() {
        const curCode = (window.state && state.regionCode) || localStorage.getItem(REGION_KEY) || 'SA';
        // Also ensure Settings -> General tab (yt_general) shows the full 33-country dropdown + V46 crystal card!
        document.querySelectorAll('[data-set-region]').forEach(rb => {
          const grp = rb.parentElement;
          if (!grp || grp.dataset.wmV46Host === '1') return;
          grp.dataset.wmV46Host = '1';
          if (!grp.parentElement.querySelector('#ytRegionSelect')) {
            const selWrap = document.createElement('div');
            selWrap.className = 'mt-2';
            selWrap.innerHTML = '<select id="ytRegionSelect" class="glass-panel w-full px-3 py-2 text-xs t-primary rounded-xl focus:outline-none"></select>';
            grp.insertAdjacentElement('afterend', selWrap);
          }
        });
        const curMode = localStorage.getItem(MODE_KEY) || 'auto';
        const curSrc = localStorage.getItem(SOURCE_KEY) || (curMode === 'manual' ? 'manual' : 'tz');

        document.querySelectorAll('#ytRegionSelect').forEach(sel => {
          populateFullSelect(sel, curCode);
          const parent = sel.parentElement;
          if (!parent || parent.querySelector('.wm-region-card')) return;
          const card = document.createElement('div');
          card.className = 'wm-region-card';
          card.innerHTML = `
            <div class="wm-region-head">
              <span class="wm-region-status-text text-[11px] t-primary inline-flex items-center gap-1"></span>
              <button type="button" class="wm-bm-chip wm-region-refresh-btn">${refSvg}<span>تحديث الموقع</span></button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" class="wm-bm-chip wm-region-auto-toggle">${pinSvg}<span>تلقائي حسب موقعي</span></button>
              <button type="button" class="wm-bm-chip wm-region-manual-toggle">اختيار يدوي</button>
            </div>
          `;
          parent.appendChild(card);
          card.querySelector('.wm-region-refresh-btn')?.addEventListener('click', () => window.wmDetectRegionAuto(true, true));
          card.querySelector('.wm-region-auto-toggle')?.addEventListener('click', () => window.wmDetectRegionAuto(true, true));
          card.querySelector('.wm-region-manual-toggle')?.addEventListener('click', () => {
            applyRegion(sel.value || curCode, 'manual', 'manual', true);
          });
        });
        syncRegionUI(curCode, curMode, curSrc);
      }

      // Passive startup detection after loadPrefs() has finished (never overwrites saved prefs!)
      setTimeout(() => {
        if (localStorage.getItem(MODE_KEY) !== 'manual') {
          const det = detectByTimezoneAndLocale();
          applyRegion(det.code, 'auto', det.source, false);
        } else {
          const savedCode = localStorage.getItem(REGION_KEY) || (window.state && state.regionCode) || 'SA';
          syncRegionUI(savedCode, 'manual', 'manual');
        }
        injectRegionCards();
      }, 680);

      let _arT = null;
      const mo = new MutationObserver(() => {
        if (_arT) return;
        _arT = setTimeout(() => { _arT = null; injectRegionCards(); }, 280);
      });
      if (document.body) mo.observe(document.body, { childList: true, subtree: true });
    })();

;
(function initWameedV50GlassSelectDroplet() {
      if (window.__wameedV50Init) return;
      window.__wameedV50Init = true;

      const modal = document.getElementById('wmGlassSelectModal');
      const titleEl = document.getElementById('wmGlassSelectTitle');
      const optsEl = document.getElementById('wmGlassSelectOptions');
      if (!modal || !optsEl) return;

      let activeBtn = null;
      let lastScrollTop = 0;
      let scrollStopTimer = null;
      let rafPending = false;
      let fingerActive = false;

      function getBtns() {
        return Array.from(optsEl.querySelectorAll('.wm-gopt'));
      }

      function ensureDrop() {
        let drop = document.getElementById('wmGlassSelectDrop');
        if (!drop) {
          drop = document.createElement('div');
          drop.id = 'wmGlassSelectDrop';
          drop.setAttribute('aria-hidden', 'true');
          optsEl.insertBefore(drop, optsEl.firstChild);
        }
        return drop;
      }

      function setHighlight(btn) {
        if (btn === activeBtn) return;
        activeBtn = btn;
        getBtns().forEach(b => b.classList.toggle('wm-drop-active', b === btn));
      }

      function findNearestBtn(contentY) {
        const btns = getBtns();
        if (!btns.length) return null;
        let best = btns[0], bestDist = Infinity;
        for (const b of btns) {
          const cy = b.offsetTop + b.offsetHeight / 2;
          const d = Math.abs(cy - contentY);
          if (d < bestDist) { bestDist = d; best = b; }
        }
        return best;
      }

      function snapDropToBtn(btn, animate = true) {
        if (!btn) return;
        const drop = ensureDrop();
        const h = Math.max(38, btn.offsetHeight || 44);
        const y = btn.offsetTop;
        drop.style.height = `${h}px`;
        drop.classList.toggle('anim', animate);
        if (!animate) {
          drop.style.transform = `translate3d(0, ${y}px, 0) scale(1, 1)`;
          drop.classList.add('ready');
          void drop.offsetHeight;
          return;
        }
        drop.style.transform = `translate3d(0, ${y}px, 0) scale(1, 1)`;
        drop.classList.add('ready');
        setHighlight(btn);
      }

      function moveDropFree(y, h, stretchY = 1) {
        const drop = ensureDrop();
        const sy = Math.max(1, Math.min(1.12, stretchY));
        const sx = Math.max(0.97, 1 - (sy - 1) * 0.25);
        drop.classList.remove('anim');
        drop.style.height = `${Math.max(38, h || 44)}px`;
        drop.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
        drop.classList.add('ready');
      }

      // 1. Native scroll tracking: droplet glides smoothly with exact scroll speed & snaps when scroll stops
      optsEl.addEventListener('scroll', () => {
        if (modal.classList.contains('hidden')) return;
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          const st = optsEl.scrollTop;
          const speed = Math.abs(st - lastScrollTop);
          lastScrollTop = st;
          const centerY = st + optsEl.clientHeight * 0.32;
          const nearest = findNearestBtn(centerY);
          if (nearest) {
            setHighlight(nearest);
            const h = Math.max(38, nearest.offsetHeight || 44);
            const maxY = Math.max(0, optsEl.scrollHeight - h - 6);
            const targetY = Math.max(0, Math.min(maxY, centerY - h / 2));
            const stretch = 1 + Math.min(0.11, speed / 95);
            moveDropFree(targetY, h, stretch);
          }
          if (scrollStopTimer) clearTimeout(scrollStopTimer);
          scrollStopTimer = setTimeout(() => {
            if (!fingerActive && !modal.classList.contains('hidden')) {
              const finalBtn = activeBtn || optsEl.querySelector('.wm-gopt.selected') || getBtns()[0];
              if (finalBtn) snapDropToBtn(finalBtn, true);
            }
          }, 110);
        });
      }, { passive: true });

      // 2. Direct finger/mouse tracking without ever blocking native touch scrolling
      optsEl.addEventListener('touchstart', (e) => {
        if (modal.classList.contains('hidden') || !e.touches || !e.touches[0]) return;
        fingerActive = true;
        const rect = optsEl.getBoundingClientRect();
        const contentY = (e.touches[0].clientY - rect.top) + optsEl.scrollTop;
        const btn = findNearestBtn(contentY);
        if (btn) snapDropToBtn(btn, true);
      }, { passive: true });

      optsEl.addEventListener('touchmove', (e) => {
        if (!fingerActive || modal.classList.contains('hidden') || !e.touches || !e.touches[0]) return;
        const rect = optsEl.getBoundingClientRect();
        const contentY = (e.touches[0].clientY - rect.top) + optsEl.scrollTop;
        const btn = findNearestBtn(contentY);
        if (btn) {
          setHighlight(btn);
          const h = Math.max(38, btn.offsetHeight || 44);
          const maxY = Math.max(0, optsEl.scrollHeight - h - 6);
          const y = Math.max(0, Math.min(maxY, contentY - h / 2));
          moveDropFree(y, h, 1.05);
        }
      }, { passive: true });

      optsEl.addEventListener('touchend', () => {
        fingerActive = false;
        if (activeBtn && !modal.classList.contains('hidden')) {
          snapDropToBtn(activeBtn, true);
        }
      }, { passive: true });

      // Desktop mouse hover glide
      optsEl.addEventListener('mousemove', (e) => {
        if (modal.classList.contains('hidden')) return;
        const btn = e.target.closest('.wm-gopt');
        if (btn && btn !== activeBtn) snapDropToBtn(btn, true);
      }, { passive: true });

      // 3. Clean initialization every time the glass picker opens
      const mo = new MutationObserver(() => {
        if (!modal.classList.contains('hidden')) {
          if (titleEl) {
            const t = (titleEl.textContent || '').trim();
            if (!t || t.includes('تلقائي') || t.includes('يدوي') || t.includes('المملكة')) {
              titleEl.textContent = 'اختر الموقع الجغرافي';
            }
          }
          activeBtn = null;
          ensureDrop();
          requestAnimationFrame(() => {
            const btns = getBtns();
            const sel = btns.find(b => b.classList.contains('selected')) || btns[0];
            if (sel) {
              optsEl.scrollTop = Math.max(0, sel.offsetTop - optsEl.clientHeight * 0.30);
              lastScrollTop = optsEl.scrollTop;
              snapDropToBtn(sel, false);
              setHighlight(sel);
            }
          });
        }
      });
      mo.observe(modal, { attributes: true, attributeFilter: ['class'] });
    })();
