/**
 * YQ DuOQuan - Quadilingual Website Script
 * Supports: Chinese (zh), English (en), Spanish (es), Portuguese (pt)
 * 
 * Features:
 * - Quadilingual language switching via translations object
 * - Product cards with lightbox
 * - Marketing content section (video scripts, knowledge cards, CTA)
 * - Market coverage table
 * - Inquiry form with mailto
 * - Mobile responsive menu
 */

// ==================== TRANSLATIONS (zh / en / es) ====================
const translations = {
  zh: {
    // Navigation
    navProducts: '产品系列',
    navApplications: '应用场景',
    navContent: '营销内容',
    navMarkets: '市场覆盖',
    navContact: '联系我们',
    // Hero
    heroBadge: '工厂直供 · 南美专供',
    heroTitle: '工业级塑壳断路器 MCCB',
    heroSubtitle: '面向巴西、阿根廷、智利、秘鲁等南美市场，适配 127/220/380V 多电压体系',
    heroBtnProducts: '查看产品系列',
    heroBtnContact: '获取批发报价',
    statProducts: '大系列产品',
    statCountries: '南美国家',
    statBreaking: '高分断能力',
    // Intro
    introTitle: '为什么选择我们？',
    introP1: '我们是一家专注于塑壳断路器（MCCB）与接线端子研发与制造的工厂，产品广泛应用于矿山、重工业、农业、光伏、商业及住宅配电等领域。',
    introP2: '针对南美市场复杂的电网环境，我们的产品覆盖 127/220/380V 多电压体系，适配 50/60Hz 频率，满足巴西、阿根廷、智利、秘鲁等国的主流配电需求。',
    feature1: '工厂直供，批发价格，支持 OEM/ODM 定制',
    feature2: '产品符合 IEC 60947-2 / JIS C8201 标准',
    feature3: 'EXW 条款，小批量可送至货代仓库，大批量上门提货',
    // Products
    productsTag: '产品系列',
    productsTitle: '断路器 & 接线端子',
    productsDesc: '9款MCCB塑壳断路器 + 7款接线端子，覆盖全场景需求',
    terminalsTitle: '接线端子系列',
    terminalsDesc: 'DIN导轨式、镀锡纯铜、IP65防护——专为南美湿热环境设计',
    // Applications
    appsTag: '应用场景',
    appsTitle: '覆盖多元行业',
    appsDesc: '产品广泛应用于南美重点行业与复杂环境',
    appMining: '矿山',
    appMiningDesc: '智利、秘鲁大型矿山高短路电流配电保护',
    appIndustry: '重工业',
    appIndustryDesc: '钢铁、水泥、化工厂主配电及分支回路',
    appAgro: '农业',
    appAgroDesc: '巴西、阿根廷大农场灌溉泵站电机保护',
    appSolar: '光伏',
    appSolarDesc: '太阳能光伏直流侧及并网配电保护',
    appCommercial: '商业',
    appCommercialDesc: '购物中心、超市、餐厅及办公楼配电',
    appResidential: '住宅',
    appResidentialDesc: '住宅小区集中电表箱及住宅配电箱',
    // Marketing Content
    contentTag: '营销内容',
    contentTitle: '营销内容',
    contentDesc: '精选短视频脚本、产品知识科普与行动号召',
    videoScriptsTitle: '短视频脚本精选',
    videoScriptsDesc: '6条精选TikTok脚本，展示产品实力与工厂实况',
    knowledgeTitle: '产品知识科普',
    knowledgeDesc: '用简单易懂的方式了解电气保护知识',
    ctaTitle: '想要获取完整产品目录？',
    ctaText: '私信 \'PRICE\' 获取我们的产品目录和报价',
    ctaBtn: '立即联系',
    // Markets
    marketsTag: '市场覆盖',
    marketsTitle: '南美市场适配',
    marketsDesc: '针对不同国家的电压与频率标准，提供适配的断路器解决方案',
    thCountry: '国家',
    thVoltage: '电压 / 频率',
    thNote: '适配说明',
    brNote: '巴西主电压体系，380V/60Hz 工业配电',
    arNote: '阿根廷标准工业/商业配电',
    clNote: '智利矿山及重工业高短路电流首选',
    peNote: '秘鲁220V单相/三相配电',
    coNote: '哥伦比亚单相商业配电',
    uyNote: '乌拉圭标准工业配电',
    ecNote: '厄瓜多尔高海拔地区配电',
    boNote: '玻利维亚高海拔应用',
    pyNote: '巴拉圭农业及工业配电',
    veNote: '委内瑞拉住宅及商业配电',
    // Contact
    contactTag: '联系我们',
    contactTitle: '获取批发报价',
    contactDesc: '欢迎华裔批发商、南美进口商、工程商洽谈合作。告诉我们您的目标市场、产品型号和采购数量，我们将尽快提供 EXW 报价。',
    emailLabel: '邮箱',
    whatsappLabel: 'WhatsApp',
    factoryLabel: '工厂地址',
    factoryAddress: '浙江省乐清市柳市镇高斯村',
    formTitle: '快速询盘',
    labelName: '姓名',
    labelCompany: '公司名称',
    labelEmail: '邮箱',
    labelWhatsApp: 'WhatsApp',
    labelProduct: '感兴趣的产品',
    optionSelect: '请选择',
    labelMessage: '需求描述',
    placeholderMessage: '请填写目标市场、采购数量、特殊要求等',
    btnSubmit: '提交询盘',
    // Footer
    footerText: '© 2026 YQ DuOQuan. 保留所有权利。',
    // Product card button
    productBtn: '立即询盘',
    // Form subject
    formSubject: '来自 YQ DuOQuan 网站询盘',
    formThanks: '询盘已提交，我们将尽快联系您！',
    // Blog / Spec / FAQ / Cases (NEW 2026-08-24)
    navFAQ: '常见问题',
    navCases: '客户案例',
    navBlog: '行业知识',
    heroBadgeEXW: '📦 EXW 条款',
    feature4: '🚀 样品 7 个工作日出货，大货 15-20 个工作日',
    specTag: '参数速查',
    specTitle: '全系列技术参数对照表',
    specDesc: '一表看懂 9 款 MCCB 的框架等级、额定电流、分断能力与适用市场',
    specColModel: '型号',
    specColFrame: '框架等级 (AF)',
    specColCurrent: '额定电流 (In)',
    specColPoles: '极数',
    specColBreaking: '分断能力 (Icu)',
    specColMarket: '主推市场',
    specNote: '※ 以上参数以产品铭牌与出厂规格书为准，如需完整 datasheet（英文/西班牙语）请通过 WhatsApp 或邮件索取。',
    faqTag: '常见问题',
    faqTitle: '客户常见问题',
    faqDesc: '快速解答您最关心的问题',
    casesTag: '客户案例',
    casesTitle: '合作案例',
    casesDesc: '来自南美市场的真实合作经验与客户故事',
    blogTag: '行业知识',
    blogTitle: '采购指南与技术科普',
    blogDesc: '面向南美采购商与工程师的实用文章，助您选型与合规',
    blogReadMore: '阅读全文'
  },

  en: {
    // Navigation
    navProducts: 'Products',
    navApplications: 'Applications',
    navContent: 'Marketing',
    navMarkets: 'Markets',
    navContact: 'Contact',
    // Hero
    heroBadge: 'Factory Direct · South America',
    heroTitle: 'Industrial MCCB Circuit Breakers',
    heroSubtitle: 'For Brazil, Argentina, Chile, Peru and South American markets. Adapted to 127/220/380V multi-voltage systems.',
    heroBtnProducts: 'View Products',
    heroBtnContact: 'Get Wholesale Quote',
    statProducts: 'Product Series',
    statCountries: 'Countries',
    statBreaking: 'High Breaking Capacity',
    // Intro
    introTitle: 'Why Choose Us?',
    introP1: 'We are a factory specialized in R&D and manufacturing of MCCB circuit breakers and terminal connectors, widely used in mining, heavy industry, agriculture, solar, commercial and residential power distribution.',
    introP2: 'For the complex grid environment in South America, our products cover 127/220/380V systems and 50/60Hz frequencies, meeting mainstream power distribution needs in Brazil, Argentina, Chile and Peru.',
    feature1: 'Factory direct, wholesale pricing, OEM/ODM supported',
    feature2: 'Compliant with IEC 60947-2 / JIS C8201 standards',
    feature3: 'EXW terms. Small orders delivered to forwarder warehouse; bulk orders picked up at factory',
    // Products
    productsTag: 'PRODUCTS',
    productsTitle: 'Circuit Breakers & Terminal Connectors',
    productsDesc: '9 MCCB series + 7 terminal connector series for full-scenario coverage',
    terminalsTitle: 'Terminal Connector Series',
    terminalsDesc: 'DIN-rail, tin-plated pure copper, IP65 — built for South America\'s humid environments',
    // Applications
    appsTag: 'APPLICATIONS',
    appsTitle: 'Industries We Serve',
    appsDesc: 'Widely used in key South American industries and challenging environments',
    appMining: 'Mining',
    appMiningDesc: 'High short-circuit current protection for large mines in Chile and Peru',
    appIndustry: 'Heavy Industry',
    appIndustryDesc: 'Main and branch power distribution for steel, cement and chemical plants',
    appAgro: 'Agriculture',
    appAgroDesc: 'Motor protection for irrigation pump stations in Brazil and Argentina',
    appSolar: 'Solar PV',
    appSolarDesc: 'DC side and grid-tied power distribution protection',
    appCommercial: 'Commercial',
    appCommercialDesc: 'Power distribution for malls, supermarkets, restaurants and offices',
    appResidential: 'Residential',
    appResidentialDesc: 'Residential meter boxes and home distribution panels',
    // Marketing Content
    contentTag: 'MARKETING',
    contentTitle: 'Marketing Content',
    contentDesc: 'Featured video scripts, product knowledge and call to action',
    videoScriptsTitle: 'Featured Video Scripts',
    videoScriptsDesc: '6 selected TikTok scripts showcasing product strength and factory reality',
    knowledgeTitle: 'Product Knowledge',
    knowledgeDesc: 'Understand electrical protection in a simple, easy way',
    ctaTitle: 'Want our full product catalog?',
    ctaText: 'DM \'PRICE\' for our catalog and pricing',
    ctaBtn: 'Contact Now',
    // Markets
    marketsTag: 'MARKETS',
    marketsTitle: 'South America Coverage',
    marketsDesc: 'Adapted circuit breaker solutions for each country\'s voltage and frequency standards',
    thCountry: 'Country',
    thVoltage: 'Voltage / Frequency',
    thNote: 'Notes',
    brNote: 'Brazil main voltage system, 380V/60Hz industrial distribution',
    arNote: 'Standard industrial/commercial distribution in Argentina',
    clNote: 'Preferred for high short-circuit current in Chilean mining & heavy industry',
    peNote: 'Peru 220V single-phase/three-phase distribution',
    coNote: 'Colombia single-phase commercial distribution',
    uyNote: 'Standard industrial distribution in Uruguay',
    ecNote: 'High-altitude distribution in Ecuador',
    boNote: 'High-altitude applications in Bolivia',
    pyNote: 'Agricultural and industrial distribution in Paraguay',
    veNote: 'Residential and commercial distribution in Venezuela',
    // Contact
    contactTag: 'CONTACT',
    contactTitle: 'Get Wholesale Quote',
    contactDesc: 'Welcome Chinese wholesale distributors, South American importers and engineering contractors. Tell us your target market, product model and quantity, and we will provide an EXW quote promptly.',
    emailLabel: 'Email',
    whatsappLabel: 'WhatsApp',
    factoryLabel: 'Factory Address',
    factoryAddress: 'Gaosi Village, Liushi Town, Yueqing City, Zhejiang Province, China',
    formTitle: 'Quick Inquiry',
    labelName: 'Name',
    labelCompany: 'Company',
    labelEmail: 'Email',
    labelWhatsApp: 'WhatsApp',
    labelProduct: 'Product of Interest',
    optionSelect: 'Please select',
    labelMessage: 'Message',
    placeholderMessage: 'Target market, quantity, special requirements...',
    btnSubmit: 'Submit Inquiry',
    // Footer
    footerText: '© 2026 YQ DuOQuan. All rights reserved.',
    // Product card button
    productBtn: 'Inquire Now',
    // Form subject
    formSubject: 'YQ DuOQuan Website Inquiry',
    formThanks: 'Inquiry submitted. We will contact you soon!',
    // Blog / Spec / FAQ / Cases (NEW 2026-08-24)
    navFAQ: 'FAQ',
    navCases: 'Cases',
    navBlog: 'Blog',
    heroBadgeEXW: '📦 EXW Terms',
    feature4: '🚀 Samples ship in 7 working days; bulk orders in 15-20 working days',
    specTag: 'SPECS',
    specTitle: 'Full Range Technical Specification Table',
    specDesc: 'Compare frame size, rated current, breaking capacity and target markets of all 9 MCCB models at a glance',
    specColModel: 'Model',
    specColFrame: 'Frame (AF)',
    specColCurrent: 'Rated Current (In)',
    specColPoles: 'Poles',
    specColBreaking: 'Breaking Capacity (Icu)',
    specColMarket: 'Key Markets',
    specNote: '※ Specifications are subject to the product nameplate and factory datasheet. Full datasheets (EN/ES) are available on request via WhatsApp or email.',
    faqTag: 'FAQ',
    faqTitle: 'Frequently Asked Questions',
    faqDesc: 'Quick answers to your most common questions',
    casesTag: 'CASES',
    casesTitle: 'Customer Cases',
    casesDesc: 'Real cooperation experiences and customer stories from South America',
    blogTag: 'Industry Insights',
    blogTitle: 'Buying Guides & Technical Articles',
    blogDesc: 'Practical articles for South American buyers and engineers',
    blogReadMore: 'Read More'
  },

  es: {
    // Navigation - Spanish for South American B2B clients
    navProducts: 'Productos',
    navApplications: 'Aplicaciones',
    navContent: 'Marketing',
    navMarkets: 'Mercados',
    navContact: 'Contacto',
    // Hero
    heroBadge: 'Directo de Fábrica · Sudamérica',
    heroTitle: 'Interruptores Industriales MCCB',
    heroSubtitle: 'Para Brasil, Argentina, Chile, Perú y mercados sudamericanos. Adaptado a sistemas multivoltaje 127/220/380V.',
    heroBtnProducts: 'Ver Productos',
    heroBtnContact: 'Solicitar Cotización',
    statProducts: 'Series de Productos',
    statCountries: 'Países',
    statBreaking: 'Alta Capacidad de Corte',
    // Intro
    introTitle: '¿Por Qué Elegirnos?',
    introP1: 'Somos una fábrica especializada en I+D y fabricación de interruptores MCCB y terminales de conexión, ampliamente utilizados en minería, industria pesada, agricultura, energía solar, distribución comercial y residencial.',
    introP2: 'Para el complejo entorno eléctrico de Sudamérica, nuestros productos cubren sistemas de 127/220/380V y frecuencias de 50/60Hz, satisfaciendo las necesidades de distribución en Brasil, Argentina, Chile y Perú.',
    feature1: 'Directo de fábrica, precios al por mayor, soporte OEM/ODM',
    feature2: 'Cumple con normas IEC 60947-2 / JIS C8201',
    feature3: 'Términos EXW. Pedidos pequeños entregados en almacén del transitorio; pedidos grandes recogidos en fábrica',
    // Products
    productsTag: 'PRODUCTOS',
    productsTitle: 'Interruptores y Terminales',
    productsDesc: '9 series MCCB + 7 series de terminales para cobertura total',
    terminalsTitle: 'Serie de Terminales',
    terminalsDesc: 'Riel DIN, cobre estañado, IP65 — diseñado para ambientes húmedos de Sudamérica',
    // Applications
    appsTag: 'APLICACIONES',
    appsTitle: 'Industrias que Atendemos',
    appsDesc: 'Ampliamente utilizados en industrias clave de Sudamérica y entornos exigentes',
    appMining: 'Minería',
    appMiningDesc: 'Protección de alta corriente de cortocircuito para grandes minas en Chile y Perú',
    appIndustry: 'Industria Pesada',
    appIndustryDesc: 'Distribución principal y de ramal para plantas de acero, cemento y química',
    appAgro: 'Agricultura',
    appAgroDesc: 'Protección de motores para estaciones de bombeo de riego en Brasil y Argentina',
    appSolar: 'Solar FV',
    appSolarDesc: 'Protección de distribución lado DC y conexión a red',
    appCommercial: 'Comercial',
    appCommercialDesc: 'Distribución para centros comerciales, supermercados, restaurantes y oficinas',
    appResidential: 'Residencial',
    appResidentialDesc: 'Cajas de medidores residenciales y paneles de distribución domésticos',
    // Marketing Content
    contentTag: 'MARKETING',
    contentTitle: 'Contenido de Marketing',
    contentDesc: 'Guiones de video destacados, conocimiento de productos y llamado a la acción',
    videoScriptsTitle: 'Guiones de Video Destacados',
    videoScriptsDesc: '6 guiones seleccionados de TikTok mostrando la fuerza del producto y la realidad de la fábrica',
    knowledgeTitle: 'Conocimiento de Productos',
    knowledgeDesc: 'Comprenda la protección eléctrica de forma sencilla',
    ctaTitle: '¿Quiere nuestro catálogo completo?',
    ctaText: 'Envía \'CATÁLOGO\' al DM para nuestro catálogo y precios',
    ctaBtn: 'Contactar Ahora',
    // Markets
    marketsTag: 'MERCADOS',
    marketsTitle: 'Cobertura Sudamericana',
    marketsDesc: 'Soluciones de interruptores adaptadas a los estándares de voltaje y frecuencia de cada país',
    thCountry: 'País',
    thVoltage: 'Voltaje / Frecuencia',
    thNote: 'Notas',
    brNote: 'Sistema principal de voltaje de Brasil, distribución industrial 380V/60Hz',
    arNote: 'Distribución industrial/comercial estándar en Argentina',
    clNote: 'Preferido para alta corriente de cortocircuito en minería e industria pesada de Chile',
    peNote: 'Distribución monofásica/trifásica 220V en Perú',
    coNote: 'Distribución comercial monofásica en Colombia',
    uyNote: 'Distribución industrial estándar en Uruguay',
    ecNote: 'Distribución en grandes altitudes en Ecuador',
    boNote: 'Aplicaciones en grandes altitudes en Bolivia',
    pyNote: 'Distribución agrícola e industrial en Paraguay',
    veNote: 'Distribución residencial y comercial en Venezuela',
    // Contact
    contactTag: 'CONTACTO',
    contactTitle: 'Obtener Cotización al por Mayor',
    contactDesc: 'Bienvenidos distribuidores mayoristas, importadores sudamericanos y contratistas de ingeniería. Díganos su mercado objetivo, modelo de producto y cantidad, y le proporcionaremos una cotización EXW rápidamente.',
    emailLabel: 'Correo',
    whatsappLabel: 'WhatsApp',
    factoryLabel: 'Dirección de Fábrica',
    factoryAddress: 'Pueblo de Gaosi, Ciudad Liushi, Yueqing, Provincia de Zhejiang, China',
    formTitle: 'Consulta Rápida',
    labelName: 'Nombre',
    labelCompany: 'Empresa',
    labelEmail: 'Correo',
    labelWhatsApp: 'WhatsApp',
    labelProduct: 'Producto de Interés',
    optionSelect: 'Seleccionar',
    labelMessage: 'Mensaje',
    placeholderMessage: 'Mercado objetivo, cantidad, requisitos especiales...',
    btnSubmit: 'Enviar Consulta',
    // Footer
    footerText: '© 2026 YQ DuOQuan. Todos los derechos reservados.',
    // Product card button
    productBtn: 'Consultar Ahora',
    // Form subject
    formSubject: 'Consulta desde el sitio web de YQ DuOQuan',
    formThanks: 'Consulta enviada. ¡Nos pondremos en contacto pronto!',
    // Blog / Spec / FAQ / Cases (NEW 2026-08-24)
    navFAQ: 'Preguntas',
    navCases: 'Casos',
    navBlog: 'Blog',
    heroBadgeEXW: '📦 Términos EXW',
    feature4: '🚀 Muestras en 7 días hábiles; pedidos grandes en 15-20 días hábiles',
    specTag: 'ESPECIFICACIONES',
    specTitle: 'Tabla Técnica de Toda la Gama',
    specDesc: 'Compare tamaño de marco, corriente nominal, capacidad de corte y mercados de los 9 modelos MCCB de un vistazo',
    specColModel: 'Modelo',
    specColFrame: 'Marco (AF)',
    specColCurrent: 'Corriente Nominal (In)',
    specColPoles: 'Polos',
    specColBreaking: 'Capacidad de Corte (Icu)',
    specColMarket: 'Mercados Clave',
    specNote: '※ Las especificaciones están sujetas a la placa del producto y la ficha técnica de fábrica. Fichas completas (EN/ES) disponibles por WhatsApp o correo.',
    faqTag: 'PREGUNTAS',
    faqTitle: 'Preguntas Frecuentes',
    faqDesc: 'Respuestas rápidas a sus preguntas más comunes',
    casesTag: 'CASOS',
    casesTitle: 'Casos de Éxito',
    casesDesc: 'Experiencias de cooperación reales e historias de clientes de Sudamérica',
    blogTag: 'Conocimiento',
    blogTitle: 'Guías de Compra y Artículos Técnicos',
    blogDesc: 'Artículos prácticos para compradores e ingenieros sudamericanos',
    blogReadMore: 'Leer Más'
  },

  pt: {
    // Navigation
    navProducts: 'Produtos',
    navApplications: 'Aplicações',
    navContent: 'Marketing',
    navMarkets: 'Mercados',
    navContact: 'Contato',
    // Hero
    heroBadge: 'Direto de Fábrica · América do Sul',
    heroTitle: 'Disjuntores Industriais MCCB',
    heroSubtitle: 'Para Brasil, Argentina, Chile, Peru e mercados sul-americanos. Adaptado a sistemas multivoltagem 127/220/380V.',
    heroBtnProducts: 'Ver Produtos',
    heroBtnContact: 'Solicitar Cotação',
    statProducts: 'Séries de Produtos',
    statCountries: 'Países',
    statBreaking: 'Alta Capacidade de Interrupção',
    // Intro
    introTitle: 'Por Que Nos Escolher?',
    introP1: 'Somos uma fábrica especializada em P&D e fabricação de disjuntores MCCB e terminais de conexão, amplamente utilizados em mineração, indústria pesada, agricultura, energia solar, distribuição comercial e residencial.',
    introP2: 'Para o complexo ambiente elétrico da América do Sul, nossos produtos cobrem sistemas de 127/220/380V e frequências de 50/60Hz, atendendo às necessidades de distribuição no Brasil, Argentina, Chile e Perú.',
    feature1: 'Direto de fábrica, preços de atacado, suporte OEM/ODM',
    feature2: 'Conforme normas IEC 60947-2 / JIS C8201',
    feature3: 'Termos EXW. Pedidos pequenos entregues no armazém do forwarder; pedidos grandes coletados na fábrica',
    // Products
    productsTag: 'PRODUTOS',
    productsTitle: 'Disjuntores e Terminais',
    productsDesc: '9 séries MCCB + 7 séries de terminais para cobertura total',
    terminalsTitle: 'Série de Terminais',
    terminalsDesc: 'Trilho DIN, cobre estanhado, IP65 — projetado para ambientes úmidos da América do Sul',
    // Applications
    appsTag: 'APLICAÇÕES',
    appsTitle: 'Indústrias que Atendemos',
    appsDesc: 'Amplamente utilizados em indústrias chave da América do Sul e ambientes exigentes',
    appMining: 'Mineração',
    appMiningDesc: 'Proteção de alta corrente de curto-circuito para grandes minas no Chile e Perú',
    appIndustry: 'Indústria Pesada',
    appIndustryDesc: 'Distribuição principal e de ramal para plantas de aço, cimento e química',
    appAgro: 'Agricultura',
    appAgroDesc: 'Proteção de motores para estações de bombeamento de irrigação no Brasil e Argentina',
    appSolar: 'Solar FV',
    appSolarDesc: 'Proteção de distribuição lado DC e conexão à rede',
    appCommercial: 'Comercial',
    appCommercialDesc: 'Distribuição para shoppings, supermercados, restaurantes e escritórios',
    appResidential: 'Residencial',
    appResidentialDesc: 'Caixas de medidores residenciais e painéis de distribuição domésticos',
    // Marketing Content
    contentTag: 'MARKETING',
    contentTitle: 'Conteúdo de Marketing',
    contentDesc: 'Roteiros de vídeo destacados, conhecimento de produtos e chamada para ação',
    videoScriptsTitle: 'Roteiros de Vídeo Destacados',
    videoScriptsDesc: '6 roteiros selecionados do TikTok mostrando a força do produto e a realidade da fábrica',
    knowledgeTitle: 'Conhecimento de Produtos',
    knowledgeDesc: 'Entenda a proteção elétrica de forma simples',
    ctaTitle: 'Quer nosso catálogo completo?',
    ctaText: 'Envie \'CATÁLOGO\' no DM para nosso catálogo e preços',
    ctaBtn: 'Contatar Agora',
    // Markets
    marketsTag: 'MERCADOS',
    marketsTitle: 'Cobertura Sul-Americana',
    marketsDesc: 'Soluções de disjuntores adaptadas aos padrões de voltagem e frequência de cada país',
    thCountry: 'País',
    thVoltage: 'Voltagem / Frequência',
    thNote: 'Observações',
    brNote: 'Sistema principal de voltagem do Brasil, distribuição industrial 380V/60Hz',
    arNote: 'Distribuição industrial/comercial padrão na Argentina',
    clNote: 'Preferido para alta corrente de curto-circuito em mineração e indústria pesada no Chile',
    peNote: 'Distribuição monofásica/trifásica 220V no Perú',
    coNote: 'Distribuição comercial monofásica na Colômbia',
    uyNote: 'Distribuição industrial padrão no Uruguai',
    ecNote: 'Distribuição em grandes altitudes no Equador',
    boNote: 'Aplicações em grandes altitudes na Bolívia',
    pyNote: 'Distribuição agrícola e industrial no Paraguai',
    veNote: 'Distribuição residencial e comercial na Venezuela',
    // Contact
    contactTag: 'CONTATO',
    contactTitle: 'Obter Cotação de Atacado',
    contactDesc: 'Bem-vindos distribuidores atacadistas, importadores sul-americanos e contratantes de engenharia. Diga-nos seu mercado-alvo, modelo de produto e quantidade, e forneceremos uma cotação EXW rapidamente.',
    emailLabel: 'E-mail',
    whatsappLabel: 'WhatsApp',
    factoryLabel: 'Endereço da Fábrica',
    factoryAddress: 'Vila de Gaosi, Cidade de Liushi, Yueqing, Província de Zhejiang, China',
    formTitle: 'Consulta Rápida',
    labelName: 'Nome',
    labelCompany: 'Empresa',
    labelEmail: 'E-mail',
    labelWhatsApp: 'WhatsApp',
    labelProduct: 'Produto de Interesse',
    optionSelect: 'Selecionar',
    labelMessage: 'Mensagem',
    placeholderMessage: 'Mercado-alvo, quantidade, requisitos especiais...',
    btnSubmit: 'Enviar Consulta',
    // Footer
    footerText: '© 2026 YQ DuOQuan. Todos os direitos reservados.',
    // Product card button
    productBtn: 'Consultar Agora',
    // Form subject
    formSubject: 'Consulta do site YQ DuOQuan',
    formThanks: 'Consulta enviada. Entraremos em contato em breve!',
    // Blog / Spec / FAQ / Cases (NEW 2026-08-24)
    navFAQ: 'FAQ',
    navCases: 'Casos',
    navBlog: 'Blog',
    heroBadgeEXW: '📦 Termos EXW',
    feature4: '🚀 Amostras em 7 dias úteis; pedidos grandes em 15-20 dias úteis',
    specTag: 'ESPECIFICAÇÕES',
    specTitle: 'Tabela Técnica da Linha Completa',
    specDesc: 'Compare moldura, corrente nominal, capacidade de interrupção e mercados dos 9 modelos MCCB',
    specColModel: 'Modelo',
    specColFrame: 'Moldura (AF)',
    specColCurrent: 'Corrente Nominal (In)',
    specColPoles: 'Polos',
    specColBreaking: 'Capacidade de Interrupção (Icu)',
    specColMarket: 'Mercados-Chave',
    specNote: '※ As especificações estão sujeitas à placa do produto e à ficha técnica de fábrica. Fichas completas (EN/ES) disponíveis via WhatsApp ou e-mail.',
    faqTag: 'PERGUNTAS',
    faqTitle: 'Perguntas Frequentes',
    faqDesc: 'Respostas rápidas para suas dúvidas mais comuns',
    casesTag: 'CASOS',
    casesTitle: 'Casos de Clientes',
    casesDesc: 'Experiências reais e histórias de clientes da América do Sul',
    blogTag: 'Conhecimento',
    blogTitle: 'Guias de Compra e Artigos Técnicos',
    blogDesc: 'Artigos práticos para compradores e engenheiros sul-americanos',
    blogReadMore: 'Ler Mais'
  }
};

// ==================== VIDEO SCRIPTS DATA ====================
const videoScripts = [
  {
    icon: '⚡',
    title: { zh: 'MCB暴力短路测试', en: 'MCB Brutal Short Circuit Test', es: 'Prueba Brutal de Cortocircuito MCB' , pt: 'Teste Brutal de Curto-Circuito MCB'},
    desc: {
      zh: '全程短路测试——我们的MCB在2毫秒内跳闸，测试后依然正常工作。',
      en: 'Full short circuit test — our MCB trips in 2 milliseconds. Still working.',
      es: 'Prueba completa de cortocircuito — nuestro MCB se dispara en 2 milisegundos. Sigue funcionando.',
      pt: 'Teste completo de curto-circuito — nosso MCB desarma em 2 milissegundos. Ainda funciona.'
    },
    tags: ['MCB', 'Test', 'UL']
  },
  {
    icon: '🏭',
    title: { zh: '工厂产线实拍', en: 'Factory Production Line', es: 'Línea de Producción de Fábrica' , pt: 'Linha de Produção da Fábrica'},
    desc: {
      zh: '8年为全球制造MCB。UL认证，每件产品都经过测试。',
      en: '8 years making MCBs for the world. UL certified, every piece tested.',
      es: '8 años fabricando MCBs para el mundo. Certificado UL, cada pieza probada.',
      pt: '8 anos fabricando MCBs para o mundo. Certificado UL, cada peça testada.'
    },
    tags: ['Factory', 'UL', '8 Years']
  },
  {
    icon: '📊',
    title: { zh: 'B/C/D曲线3秒选对', en: 'B/C/D Curve: Choose in 3 Seconds', es: 'Curva B/C/D: Elige en 3 Segundos' , pt: 'Curva B/C/D: Escolha em 3 Segundos'},
    desc: {
      zh: 'B用于家庭，C用于工厂，D用于电机。收藏保存！',
      en: 'B for home, C for factory, D for motors. Save this!',
      es: 'B para casa, C para fábrica, D para motores. ¡Guarda esto!',
      pt: 'B para casa, C para fábrica, D para motores. Salve isso!'
    },
    tags: ['B/C/D', 'Guide', 'Tips']
  },
  {
    icon: '🌐',
    title: { zh: '美标MCB vs 欧标MCB', en: 'US Standard vs European Standard MCB', es: 'MCB Estándar EE.UU. vs Estándar Europeo' , pt: 'MCB Padrão EUA vs Padrão Europeu'},
    desc: {
      zh: '美标和欧标不可互换使用。',
      en: 'US standard and European standard are NOT interchangeable.',
      es: 'El estándar estadounidense y el europeo NO son intercambiables.',
      pt: 'Padrão americano e europeu NÃO são intercambiáveis.'
    },
    tags: ['US', 'EU', 'Comparison']
  },
  {
    icon: '🔍',
    title: { zh: 'MCB为什么会跳闸？5个原因', en: 'Why Does an MCB Trip? 5 Reasons', es: '¿Por Qué se Dispara un MCB? 5 Razones' , pt: 'Por Que o MCB Desarma? 5 Razões'},
    desc: {
      zh: '过载、短路、过热、线路老化、断路器故障。',
      en: 'Overload, short circuit, overheating, aging wires, faulty breaker.',
      es: 'Sobrecarga, cortocircuito, sobrecalentamiento, cables envejecidos, disyuntor defectuoso.',
      pt: 'Sobrecarga, curto-circuito, superaquecimento, fios envelhecidos, disjuntor com defeito.'
    },
    tags: ['MCB', 'Tips', '5 Reasons']
  },
  {
    icon: '💰',
    title: { zh: '20元 vs 200元MCB拆解对比', en: '¥20 vs ¥200 MCB Teardown', es: 'Despiece: MCB de ¥20 vs ¥200' , pt: 'Desmontagem: MCB de ¥20 vs ¥200'},
    desc: {
      zh: '外观相同，标签相同，里面是什么？我们只卖好的那个。',
      en: 'Same look. Same label. What\'s inside? We only sell the good one.',
      es: 'Mismo aspecto. Misma etiqueta. ¿Qué hay dentro? Solo vendemos el bueno.',
      pt: 'Mesma aparência. Mesmo rótulo. O que tem dentro? Só vendemos o bom.'
    },
    tags: ['Teardown', 'Quality', 'Comparison']
  }
];

// ==================== KNOWLEDGE CARDS DATA ====================
const knowledgeCards = [
  {
    icon: '🛡',
    title: {
      zh: '9种电气保护设备一句话搞懂',
      en: '9 Electrical Protection Devices in One Sentence',
      es: '9 Dispositivos de Protección Eléctrica en Una Frase',
      pt: '9 Dispositivos de Proteção Elétrica em Uma Frase'
    },
    desc: {
      zh: 'MCB=保护电线 / RCCB=保护人 / RCBO=两者都保护。一目了然，快速选型。',
      en: 'MCB=Wire / RCCB=Human / RCBO=Both. Clear at a glance, fast selection.',
      es: 'MCB=Cable / RCCB=Persona / RCBO=Ambos. Claro de un vistazo, selección rápida.',
      pt: 'MCB=Cabo / RCCB=Pessoa / RCBO=Ambos. Claro num relance, seleção rápida.'
    },
    tags: ['MCB', 'RCCB', 'RCBO']
  },
  {
    icon: '🧪',
    title: {
      zh: '端子盐水浸泡测试',
      en: 'Terminal Salt Water Soak Test',
      es: 'Prueba de Inmersión en Agua Salada',
      pt: 'Teste de Imersão em Água Salada'
    },
    desc: {
      zh: '镀锡纯铜 vs 裸铜端子，抗腐蚀性能对比。镀锡纯铜更适合南美湿热气候。',
      en: 'Tinned pure copper vs bare copper terminals, corrosion resistance comparison. Tinned copper is better suited for South America\'s humid climate.',
      es: 'Cobre puro estañado vs terminales de cobre desnudo, comparación de resistencia a la corrosión. El cobre estañado es más adecuado para el clima húmedo de Sudamérica.',
      pt: 'Cobre puro estanhado vs terminais de cobre nu, comparação de resistência à corrosão. Cobre estanhado é mais adequado para o clima úmido da América do Sul.'
    },
    tags: ['Test', 'Corrosion', 'Copper']
  },
  {
    icon: '💵',
    title: {
      zh: '价格对比：同标准省30%',
      en: 'Price Comparison: 30% Cheaper, Same Standard',
      es: 'Comparación de Precios: 30% Más Barato, Misma Norma',
      pt: 'Comparação de Preços: 30% Mais Barato, Mesma Norma'
    },
    desc: {
      zh: '同等UL标准，比当地品牌便宜30%。品质不变，成本更优。',
      en: 'Same UL standard, 30% cheaper than local brands. Same quality, better cost.',
      es: 'Misma norma UL, 30% más barato que las marcas locales. Misma calidad, mejor costo.',
      pt: 'Mesma norma UL, 30% mais barato que marcas locais. Mesma qualidade, melhor custo.'
    },
    tags: ['Price', 'UL', '30% Off']
  }
];

// ==================== SPEC COMPARISON TABLE (NEW 2026-08-09) ====================
const specTable = [
  { model: 'NF63-CW',        frame: '—',     current: '63A',  poles: '3P', icu: 'Ue AC 800V / 690V',            market: { zh: '巴西・阿根廷・智利・哥伦比亚・秘鲁', en: 'Brazil·Argentina·Chile·Colombia·Peru', es: 'Brasil·Argentina·Chile·Colombia·Perú' } },
  { model: 'HIGH CURRENT',   frame: '—',     current: '150A', poles: '3P', icu: { zh: '高分断型', en: 'High breaking', es: 'Alto corte' }, market: { zh: '巴西・智利・秘鲁・哥伦比亚', en: 'Brazil·Chile·Peru·Colombia', es: 'Brasil·Chile·Perú·Colombia' } },
  { model: 'ABE 103b',       frame: '100AF', current: '63A',  poles: '3P', icu: '25kA@220/240V · 14kA@380V', market: { zh: '巴西 380V/60Hz', en: 'Brazil 380V/60Hz', es: 'Brasil 380V/60Hz' } },
  { model: 'ABE 102b',       frame: '100AF', current: '100A', poles: '2P', icu: '25kA@AC220/240V · 5kA@DC250V', market: { zh: '光伏 / 直流系统', en: 'Solar PV / DC systems', es: 'Solar FV / sistemas CC' } },
  { model: 'EZC100H ⭐',     frame: '100AF', current: '100A', poles: '3P', icu: '100kA@220V', market: { zh: '全南美旗舰款', en: 'Flagship for all South America', es: 'Estrella para toda Sudamérica' } },
  { model: 'NF100-CS',       frame: '100AF', current: '100A', poles: '3P', icu: { zh: '高分断 IEC/BS', en: 'High breaking IEC/BS', es: 'Alto corte IEC/BS' }, market: { zh: '英制标准地区', en: 'BS-standard regions', es: 'Regiones norma BS' } },
  { model: 'Compact NSX',    frame: '—',     current: { zh: '导轨安装', en: 'DIN rail', es: 'Riel DIN' }, poles: '—', icu: { zh: '住宅/商业配电', en: 'Residential/commercial', es: 'Residencial/comercial' }, market: { zh: '南美通用', en: 'South America general', es: 'Sudamérica general' } },
  { model: 'Compact NSX CAUTION', frame: '—', current: { zh: '安全警示型', en: 'Safety warning type', es: 'Tipo advertencia' }, poles: '—', icu: { zh: '工业/矿山合规', en: 'Industrial/mining compliance', es: 'Cumplimiento industrial/minero' }, market: { zh: '矿山・高海拔项目', en: 'Mining · high-altitude projects', es: 'Minería · proyectos de altura' } },
  { model: 'NF125-S',        frame: '125AF', current: '160A', poles: '3P', icu: { zh: '标准型塑壳', en: 'Standard MCCB', es: 'MCCB estándar' }, market: { zh: '巴西・智利・阿根廷・哥伦比亚', en: 'Brazil·Chile·Argentina·Colombia', es: 'Brasil·Chile·Argentina·Colombia' } }
];

// ==================== FAQ DATA (UPDATED 2026-08-09) ====================
const faqData = [
  {
    q: { zh: '最小起订量（MOQ）是多少？', en: 'What is the Minimum Order Quantity (MOQ)?', es: '¿Cuál es la Cantidad Mínima de Pedido (MOQ)?' },
    a: { zh: '我们的标准 MOQ 为 1 台（样品单），批发单建议 20 台起订，可混款。批量订单价格更优，欢迎咨询批量报价。', en: 'Our standard MOQ is 1 unit for samples. Wholesale orders start from 20 units with mixed models welcome. Bulk pricing is more competitive. Contact us for volume quotes.', es: 'Nuestra MOQ estándar es de 1 unidad para muestras. Pedidos al por mayor desde 20 unidades con modelos mixtos. Precios mejores para pedidos grandes. Contáctenos para cotizaciones por volumen.' }
  },
  {
    q: { zh: '产品有哪些认证？', en: 'What certifications do your products have?', es: '¿Qué certificaciones tienen sus productos?' },
    a: { zh: '我们的产品已通过 CCC（中国）、CE（欧盟）认证，符合 IEC 60947-2 和 JIS C8201 国际标准。根据目标市场，我们可提供相应认证文件。', en: 'Our products hold CCC (China) and CE (EU) certifications, compliant with IEC 60947-2 and JIS C8201. We can provide certification documents according to your target market requirements.', es: 'Nuestros productos tienen certificaciones CCC (China) y CE (UE), cumpliendo con IEC 60947-2 y JIS C8201. Podemos proporcionar documentos de certificación según los requisitos de su mercado.' }
  },
  {
    q: { zh: '支持 OEM/ODM 定制吗？', en: 'Do you support OEM/ODM customization?', es: '¿Soporta OEM/ODM personalizado?' },
    a: { zh: '是的，我们支持 OEM/ODM 定制，包括外壳印字、标签定制、品牌贴牌等。起订量 100 台起，定制周期约 15 个工作日。', en: 'Yes, we support OEM/ODM customization including housing printing, label customization, and brand OEM. MOQ starts from 100 units with approximately 15 working days lead time.', es: 'Sí, soportamos OEM/ODM personalizado incluyendo impresión de carcasa, etiquetas y marca OEM. MOQ desde 100 unidades con aproximadamente 15 días hábiles.' }
  },
  {
    q: { zh: '交期多久？可以空运吗？', en: 'What is the lead time? Can you ship by air?', es: '¿Cuál es el plazo de entrega? ¿Pueden enviar por aire?' },
    a: { zh: '样品 7 个工作日出货，大货 15-20 个工作日。我们支持海运、空运和快递。紧急订单可安排 DHL/FedEx 空运，运费到付。', en: 'Samples ship in 7 working days; bulk orders in 15-20 working days. We support sea freight, air freight and courier. Urgent orders can be arranged via DHL/FedEx with freight collect.', es: 'Muestras en 7 días hábiles; pedidos grandes en 15-20 días hábiles. Soportamos envío marítimo, aéreo y courier. Pedidos urgentes pueden enviarse por DHL/FedEx con flete por cobrar.' }
  },
  {
    q: { zh: '付款方式是什么？', en: 'What are the payment terms?', es: '¿Cuáles son los términos de pago?' },
    a: { zh: '样品和小单支持 T/T 或 PayPal。大单建议 T/T 30% 定金，余款出货前付清。我们也接受信用证（L/C）支付。', en: 'Samples and small orders: T/T or PayPal. Large orders: T/T 30% deposit, balance before shipment. Letter of Credit (L/C) is also accepted for large orders.', es: 'Muestras y pedidos pequeños: T/T o PayPal. Pedidos grandes: T/T 30% de depósito, saldo antes del envío. También aceptamos Carta de Crédito (L/C).' }
  },
  {
    q: { zh: '如何确保产品适合南美市场？', en: 'How do you ensure products are suitable for South American markets?', es: '¿Cómo aseguran que los productos sean adecuados para Sudamérica?' },
    a: { zh: '我们的产品覆盖南美主要电压体系（127/220/380V，50/60Hz），可适配巴西、阿根廷、智利、秘鲁、哥伦比亚等 10 个国家的主流配电标准。产品符合 IEC 标准，可对接当地认证。', en: "Our products cover South America's main voltage systems (127/220/380V, 50/60Hz), suitable for Brazil, Argentina, Chile, Peru, Colombia and 9 other countries. Products comply with IEC standards for local certification.", es: 'Nuestros productos cubren los principales sistemas de voltaje de Sudamérica (127/220/380V, 50/60Hz), adecuados para Brasil, Argentina, Chile, Perú, Colombia y 9 países más. Cumplen con normas IEC para certificación local.' }
  },
  {
    q: { zh: '有产品目录和规格书（datasheet）吗？', en: 'Do you have a product catalog and datasheets?', es: '¿Tienen catálogo de productos y fichas técnicas?' },
    a: { zh: '有的。我们有中英文产品目录 PDF，以及每款产品的规格书（英文/西班牙语）。WhatsApp 或邮件联系我们即可获取。', en: 'Yes. We have Chinese and English product catalog PDFs, plus datasheets for each product in English/Spanish. Contact us via WhatsApp or email to receive them.', es: 'Sí. Tenemos catálogos en PDF en chino e inglés, más fichas técnicas en inglés/español para cada producto. Contáctenos por WhatsApp o correo para recibirlos.' }
  },
  {
    q: { zh: '可以参观工厂吗？', en: 'Can I visit your factory?', es: '¿Puedo visitar su fábrica?' },
    a: { zh: '欢迎！如果您计划来中国，可以安排参观我们的工厂和仓库。请提前通过 WhatsApp 或邮件联系我们，以便我们做好接待准备。', en: 'Welcome! If you plan to visit China, we can arrange a factory and warehouse tour. Please contact us via WhatsApp or email in advance so we can prepare for your visit.', es: '¡Bienvenido! Si planea visitar China, podemos organizar una visita a la fábrica y almacén. Contáctenos por WhatsApp o correo con anticipación para preparar su visita.' }
  },
  {
    q: { zh: '产品质保多久？售后如何处理？', en: 'What is the warranty period? How is after-sales handled?', es: '¿Cuál es el período de garantía? ¿Cómo se gestiona la posventa?' },
    a: { zh: '所有产品提供 18 个月质保（自出货日起）。质保期内因产品质量问题导致的故障，我们免费提供替换件，随下一批订单一同发出。我们保留常用型号的备件库存，确保快速响应。', en: 'All products come with an 18-month warranty (from shipment date). For failures caused by quality issues within the warranty period, we provide free replacement parts shipped with your next order. We keep spare-part stock of common models to ensure fast response.', es: 'Todos los productos tienen 18 meses de garantía (desde la fecha de envío). Ante fallas por problemas de calidad dentro de la garantía, ofrecemos repuestos gratuitos enviados con su siguiente pedido. Mantenemos stock de repuestos de modelos comunes para una respuesta rápida.' }
  },
  {
    q: { zh: '你们有 Facebook 或社媒渠道吗？如何联系更方便？', en: 'Do you have a Facebook or social media channel? What is the easiest way to reach you?', es: '¿Tienen Facebook o canal de redes sociales? ¿Cuál es la mejor forma de contactarlos?' },
    a: { zh: '是的！我们已在 Facebook 建立南美市场自动化拓客网络，覆盖 16 个南美电气相关群组，每天定时更新产品内容和行业资讯。您也可以通过 WhatsApp（+86 156 6970 9703）或邮件（liujie@yqduoquan.cn）直接联系我们，回复更及时。', en: 'Yes! We have established a South American market automation outreach network on Facebook, covering 16 electrical groups across South America with daily content updates. You can also reach us directly via WhatsApp (+86 156 6970 9703) or email (liujie@yqduoquan.cn) for faster response.', es: '¡Sí! Hemos establecido una red de outreach automatizado en Facebook para el mercado sudamericano, cubriendo 16 grupos eléctricos en Sudamérica con actualizaciones diarias de contenido. También puede contactarnos directamente por WhatsApp (+86 156 6970 9703) o correo (liujie@yqduoquan.cn) para una respuesta más rápida.' }
  },
  {
    q: { zh: '发了询盘多久能收到回复？哪种联系方式最快？', en: 'How fast will I get a reply? Which contact channel is fastest?', es: '¿Qué tan rápido recibiré respuesta? ¿Qué canal es más rápido?' },
    a: { zh: '我们每个工作日早上固定检查询盘邮箱，邮件询盘一般 24 小时内回复（工作日）。如果您需要当天报价，<strong>强烈建议直接 WhatsApp（+86 156 6970 9703）</strong>，中国时间 09:00–22:00 基本即时回复，也方便直接发送产品图片、铭牌照和报价单。若您发邮件后 48 小时未收到回复，很可能是邮件被垃圾箱拦截，请改用 WhatsApp 联系我们。', en: 'We check our inquiry mailbox every working morning and normally reply to email inquiries within 24 hours (business days). If you need a same-day quote, <strong>we strongly recommend WhatsApp (+86 156 6970 9703)</strong> — we reply almost instantly between 09:00 and 22:00 China time, and it is the easiest way to receive product photos, nameplate images and quotations. If you have not heard back 48 hours after emailing, your message was most likely caught by a spam filter — please reach us on WhatsApp instead.', es: 'Revisamos nuestro buzón de consultas cada mañana laborable y normalmente respondemos los correos en 24 horas (días hábiles). Si necesita una cotización el mismo día, <strong>recomendamos WhatsApp (+86 156 6970 9703)</strong>: respondemos casi al instante entre las 09:00 y 22:00 hora de China, y es la forma más fácil de recibir fotos del producto, imágenes de placa y cotizaciones. Si tras 48 horas no recibe respuesta a su correo, probablemente fue filtrado como spam: contáctenos por WhatsApp.' }
  },
  {
    q: { zh: '进口到南美需要多少关税？清关流程是怎样的？', en: 'What are the import tariffs to South America? What is the customs clearance process?', es: '¿Cuáles son los aranceles de importación a Sudamérica? ¿Cuál es el proceso de despacho aduanero?' },
    a: { zh: '南美各国关税政策不同：巴西 MCCB 进口关税约 15-20%，需 INMETRO 认证；阿根廷约 14%；智利约 6%；秘鲁约 4%。我们可提供 <strong>形式发票（Proforma Invoice）</strong>、<strong>原产地证（CO）</strong> 和 <strong>装箱单（Packing List）</strong>，支持您顺利清关。建议提前确认目的地国的认证要求，我们将配合提供所需文件。', en: 'South American import tariffs vary by country: Brazil MCCB ~15-20% import duty, requires INMETRO certification; Argentina ~14%; Chile ~6%; Peru ~4%. We can provide <strong>Proforma Invoice</strong>, <strong>Certificate of Origin (CO)</strong> and <strong>Packing List</strong> to support your customs clearance. We recommend confirming destination country certification requirements in advance — we will provide all necessary documentation.', es: 'Los aranceles sudamericanos varían según el país: Brasil MCCB ~15-20% de arancel, requiere certificación INMETRO; Argentina ~14%; Chile ~6%; Perú ~4%. Podemos proporcionar <strong>Factura Proforma</strong>, <strong>Certificado de Origen (CO)</strong> y <strong>Lista de Empaque</strong> para respaldar su despacho aduanero. Recomendamos confirmar los requisitos de certificación del país de destino con anticipación — proporcionaremos toda la documentación necesaria.' }
  },
  {
    q: { zh: '巴西市场的 INMETRO 认证是什么？产品需要取得该认证才能清关吗？', en: 'What is INMETRO certification for Brazil? Do products need it for customs clearance?', es: '¿Qué es la certificación INMETRO para Brasil? ¿Los productos la necesitan para el despacho aduanero?' },
    a: { zh: '<strong>INMETRO</strong>（Instituto Nacional de Metrologia）是巴西国家计量、质量和技术研究院，进口电器产品通常需要通过其认证。实际操作中，<strong>大批量商业进口</strong>（如工程商/批发商集装箱进口）通常需要 INMETRO 证书才能清关；而<strong>小批量样品进口</strong>则可能通过形式发票＋原产地证方式清关（视海关官员判断）。我们的断路器产品符合 IEC 60947-2 国际标准，理论上可对接 INMETRO 认证流程。如您有批量进口巴西的计划，建议提前告知，我们将配合提供技术文件、测试报告和工厂资质，支持您申请或委托第三方认证机构（如 TüV、BV、TÜV SÜD）完成 INMETRO 认证。', en: '<strong>INMETRO</strong> (Instituto Nacional de Metrologia) is Brazil\'s National Institute of Metrology, Quality and Technology. Imported electrical products typically require INMETRO certification. In practice, <strong>large-scale commercial imports</strong> (container shipments by contractors/wholesalers) usually need INMETRO certification for customs clearance, while <strong>small sample shipments</strong> may clear with a Proforma Invoice + Certificate of Origin (depending on customs officer discretion). Our circuit breakers comply with IEC 60947-2 international standard, which can serve as the technical basis for INMETRO certification. If you plan to import to Brazil in bulk, please inform us in advance — we will provide technical documents, test reports and factory qualifications to support your INMETRO application through third-party certification bodies (e.g. TüV, BV, TÜV SÜD).', es: '<strong>INMETRO</strong> (Instituto Nacional de Metrologia) es el Instituto Nacional de Metrología, Calidad y Tecnología de Brasil. Los productos eléctricos importados típicamente requieren certificación INMETRO. En la práctica, las <strong>importaciones comerciales a gran escala</strong> (envíos de contenedores por contratistas/mayoristas) generalmente necesitan certificación INMETRO para el despacho aduanero, mientras que los <strong>envíos pequeños de muestras</strong> pueden despacharse con Factura Proforma + Certificado de Origen (según criterio del oficial de aduanas). Nuestros disyuntores cumplen con la norma internacional IEC 60947-2, que puede servir como base técnica para la certificación INMETRO. Si planea importar a Brasil en volumen, infórmenos con anticipación — proporcionaremos documentos técnicos, informes de pruebas y calificaciones de fábrica para respaldar su solicitud de certificación INMETRO a través de organismos de certificación terceros (p. ej. TüV, BV, TÜV SÜD).' }
  },
  {
    q: { zh: '巴西市场进口 MCCB 需要哪些认证和资质？', en: 'What certifications and qualifications are required to import MCCBs into Brazil?', es: '¿Qué certificaciones y cualificaciones se necesitan para importar MCCBs a Brasil?' },
    a: { zh: '巴西市场对电气产品的合规要求较为严格，进口 MCCB 主要涉及以下认证体系：\n\n**1. INMETRO 认证**\n巴西官方强制认证，通过 INMETRO 认可实验室测试后颁发证书，涵盖安全、性能、EMC 等方面。大型商业进口几乎必需。\n\n**2. ABNT 标准符合性**\n巴西国家标准（NBR）通常等同或参考 IEC 标准，MCCB 产品符合 IEC 60947-2 即可作为技术依据。\n\n**3. 我们的资质支持**\n我们可提供：CCC/ CE 证书、IEC 60947-2 测试报告、产品规格书（英文/西班牙语）、工厂资质文件，支持您委托 TüV、BV、DNV 等国际认证机构完成 INMETRO 认证。\n\n**4. 建议流程**\n确认进口量级（样品 vs 集装箱）→ 评估是否需要 INMETRO → 联系我们获取技术文件 → 委托第三方机构申请认证 → 完成清关。', en: 'Brazil has strict compliance requirements for electrical products. Importing MCCBs mainly involves the following certification systems:\n\n**1. INMETRO Certification**\nBrazil\'s mandatory certification through INMETRO-accredited labs, covering safety, performance and EMC. Almost essential for large commercial imports.\n\n**2. ABNT Standard Compliance**\nBrazilian national standards (NBR) are typically equivalent to or reference IEC standards — products compliant with IEC 60947-2 can serve as technical basis.\n\n**3. Our Credentials**\nWe can provide: CCC/CE certificates, IEC 60947-2 test reports, product datasheets (EN/ES), and factory qualification documents to support your INMETRO application through international certification bodies such as TüV, BV, or DNV.\n\n**4. Recommended Process**\nConfirm import scale (sample vs container) → Assess INMETRO requirement → Contact us for technical documents → Commission third-party certification → Complete customs clearance.', es: 'Brasil tiene requisitos estrictos de cumplimiento para productos eléctricos. Importar MCCBs implica principalmente los siguientes sistemas de certificación:\n\n**1. Certificación INMETRO**\nCertificación obligatoria de Brasil a través de laboratorios acreditados por INMETRO, que cubre seguridad, rendimiento y EMC. Casi esencial para importaciones comerciales a gran escala.\n\n**2. Cumplimiento de Norma ABNT**\nLas normas nacionales brasileñas (NBR) suelen ser equivalentes o hacer referencia a normas IEC — los productos que cumplen con IEC 60947-2 pueden servir como base técnica.\n\n**3. Nuestras Credenciales**\nPodemos proporcionar: certificados CCC/CE, informes de pruebas IEC 60947-2, fichas técnicas de productos (EN/ES) y documentos de calificación de fábrica para respaldar su solicitud de certificación INMETRO a través de organismos de certificación internacionales como TüV, BV o DNV.\n\n**4. Proceso Recomendado**\nConfirmar escala de importación (muestra vs contenedor) → Evaluar requisito INMETRO → Contactarnos para documentos técnicos → Contratar certificación de terceros → Completar despacho aduanero.' }
  }
];

// ==================== CUSTOMER CASES DATA (NEW) ====================
const customerCases = [
  {
    flag: '🇵🇪',
    country: { zh: '秘鲁', en: 'Peru', es: 'Perú' },
    company: 'PROMELSA',
    companyFull: { zh: 'PROMELSA 电气分销商', en: 'PROMELSA Electrical Distributor', es: 'PROMELSA Distribuidora Eléctrica' },
    story: {
      zh: '向 PROMELSA 发送了英文开发信和产品目录 PDF，对方官网有完整电工产品线，已收到回复，正在洽谈 NF63-CW 系列报价。',
      en: 'Sent English sales email and product catalog PDF to PROMELSA. Their website shows a complete electrical product line. Reply received, currently negotiating NF63-CW series pricing.',
      es: 'Enviamos correo de ventas en inglés y catálogo PDF a PROMELSA. Su web muestra una línea completa de productos eléctricos. Respuesta recibida, negociando precios de la serie NF63-CW.'
    },
    product: { zh: '主打产品', en: 'Key Product', es: 'Producto Principal' },
    productName: 'NF63-CW 3P 63A',
    status: { zh: '🔄 洽谈中', en: '🔄 In Negotiation', es: '🔄 En Negociación' }
  },
  {
    flag: '🇦🇷',
    country: { zh: '阿根廷', en: 'Argentina', es: 'Argentina' },
    company: 'Puente Montajes',
    companyFull: { zh: 'Puente Montajes 工程商', en: 'Puente Montajes Engineering Contractor', es: 'Puente Montajes Contratista de Ingeniería' },
    story: {
      zh: '专注阿根廷市场的华商工程商，介绍了美标 MCB 和接线端子产品，对方正在评估适合当地项目的规格型号。',
      en: 'Chinese-Australian engineering contractor focused on Argentina market. Introduced US-standard MCBs and terminal connectors. Customer evaluating specifications suitable for local projects.',
      es: 'Contratista de ingeniería con enfoque en el mercado argentino. Presentamos MCBs de estándar estadounidense y conectores de terminales. Cliente evaluando especificaciones para proyectos locales.'
    },
    product: { zh: '主打产品', en: 'Key Product', es: 'Producto Principal' },
    productName: 'ABE 103b + 接线端子',
    status: { zh: '🔄 评估中', en: '🔄 Evaluating', es: '🔄 En Evaluación' }
  },
  {
    flag: '🇬🇾',
    country: { zh: '圭亚那', en: 'Guyana', es: 'Guyana' },
    company: "Prem's Electrical",
    companyFull: { zh: "Prem's Electrical 全国最大电气分销商", en: "Prem's Electrical - Largest Electrical Distributor in Guyana", es: "Prem's Electrical - Mayor Distribuidor Eléctrico de Guyana" },
    story: {
      zh: "圭亚那全国最大电气分销商，重点推荐了断路器产品线。华裔背景客户，沟通顺畅，已建立长期合作意向。",
      en: "Guyana's largest electrical distributor. Focused on circuit breaker product line. Chinese-heritage client with smooth communication. Long-term cooperation intent established.",
      es: "Mayor distribuidor eléctrico de Guyana. Enfocado en línea de disyuntores. Cliente de herencia china, comunicación fluida. Establecida intención de cooperación a largo plazo."
    },
    product: { zh: '主打产品', en: 'Key Product', es: 'Producto Principal' },
    productName: 'HIGH CURRENT 3P 150A',
    status: { zh: '🤝 合作意向', en: '🤝 Cooperation Intent', es: '🤝 Intención de Cooperación' }
  },
  {
    flag: '🇨🇴',
    country: { zh: '哥伦比亚', en: 'Colombia', es: 'Colombia' },
    company: 'Melexa',
    companyFull: { zh: 'Melexa 电气进口商', en: 'Melexa Electrical Importer', es: 'Melexa Importador Eléctrico' },
    story: {
      zh: '已向 Melexa 发送西班牙语开发信，并提供了 EXW 报价单。目前等待对方对 EZC100H 旗舰款高压分断断路器的反馈。',
      en: 'Sent Spanish-language sales email to Melexa with EXW quote attached. Awaiting feedback on the EZC100H flagship high-breaking circuit breaker.',
      es: 'Enviado correo en español a Melexa con cotización EXW adjunta. Esperando comentarios sobre el disyuntor estrella EZC100H de alto corte.'
    },
    product: { zh: '主打产品', en: 'Key Product', es: 'Producto Principal' },
    productName: 'EZC100H 3P 100A ⭐ 旗舰',
    status: { zh: '📋 等待回复', en: '📋 Awaiting Reply', es: '📋 Esperando Respuesta' }
  },
  {
    flag: '🇧🇷',
    country: { zh: '巴西', en: 'Brazil', es: 'Brasil' },
    company: 'EletroFort',
    companyFull: { zh: 'EletroFort 电气批发商', en: 'EletroFort Electrical Wholesaler', es: 'EletroFort Mayorista Eléctrico' },
    story: {
      zh: '巴西圣保罗大型电气批发商，通过 Facebook 自动化开发信联系，已发送 NF125-S 和 EZC100H 产品目录，洽谈中。',
      en: 'Large electrical wholesaler in São Paulo, Brazil. Contacted via Facebook automated outreach. Catalog for NF125-S and EZC100H sent. Currently in negotiation.',
      es: 'Mayorista eléctrico a gran escala en São Paulo, Brasil. Contactado a través de outreach automatizado por Facebook. Catálogo de NF125-S y EZC100H enviado. En negociación.'
    },
    product: { zh: '主打产品', en: 'Key Product', es: 'Producto Principal' },
    productName: 'NF125-S 3P 160A',
    status: { zh: '📋 洽谈中', en: '📋 In Negotiation', es: '📋 En Negociación' }
  }
];

// ==================== BLOG DATA (NEW 2026-08-24) ====================
const blogData = [
  {
    icon: '📐',
    title: {
      zh: '如何正确选型 MCCB：框架、电流与分断能力',
      en: 'How to Choose the Right MCCB: Frame Size, Current Rating & Breaking Capacity',
      es: 'Cómo Elegir el MCCB Correcto: Marco, Corriente y Capacidad de Corte'
    },
    desc: {
      zh: '采购经理必读的四参数选型法，附南美电压速查表。',
      en: 'A four-parameter selection method for buyers, with a South America voltage reference.',
      es: 'Método de selección de cuatro parámetros, con referencia de voltaje sudamericana.'
    },
    url: 'blog/mccb-selection-guide.html'
  },
  {
    icon: '⚖️',
    title: {
      zh: 'MCCB 和 MCB 的区别：完整对比',
      en: 'MCCB vs MCB: What\'s the Difference? A Complete Comparison',
      es: 'MCCB vs MCB: ¿Cuál es la Diferencia? Comparación Completa'
    },
    desc: {
      zh: '额定电流、分断能力、脱扣曲线逐项对比，选对不花冤枉钱。',
      en: 'Rated current, breaking capacity and trip curves compared side by side.',
      es: 'Corriente nominal, capacidad de corte y curvas de disparo comparadas.'
    },
    url: 'blog/mccb-vs-mcb.html'
  },
  {
    icon: '🇧🇷',
    title: {
      zh: '巴西 INMETRO 认证完整进口指南',
      en: 'Brazil INMETRO Certification for Circuit Breakers: Complete Import Guide',
      es: 'Certificación INMETRO de Brasil: Guía Completa de Importación'
    },
    desc: {
      zh: '什么是 INMETRO、何时需要、关税多少、认证流程五步搞定。',
      en: 'What INMETRO is, when it is required, tariffs, and the 5-step certification process.',
      es: 'Qué es INMETRO, cuándo se requiere, aranceles y el proceso de 5 pasos.'
    },
    url: 'blog/brazil-inmetro-certification.html'
  },
  {
    icon: '🗺️',
    title: {
      zh: '南美各国电压与频率标准速查',
      en: 'South America Voltage & Frequency Standards Guide (127/220/380V)',
      es: 'Guía de Estándares de Voltaje y Frecuencia de Sudamérica (127/220/380V)'
    },
    desc: {
      zh: '10 国电压/频率一表速查，避免选错频率的断路器。',
      en: 'Voltage and frequency for 10 countries in one table, to avoid the wrong frequency.',
      es: 'Voltaje y frecuencia de 10 países en una tabla, para evitar la frecuencia equivocada.'
    },
    url: 'blog/south-america-voltage-standards.html'
  },
  {
    icon: '⚡',
    title: {
      zh: 'MCCB 分断能力（Icu）科普',
      en: 'MCCB Breaking Capacity (Icu) Explained: Why It Matters',
      es: 'Capacidad de Corte (Icu) del MCCB Explicada: Por Qué Importa'
    },
    desc: {
      zh: 'Icu 与 Ics 的区别，按应用场景选对 kA 等级避免断路器失效。',
      en: 'Icu vs Ics, and how to pick the right kA rating by application.',
      es: 'Icu vs Ics, y cómo elegir la clasificación kA correcta por aplicación.'
    },
    url: 'blog/mccb-breaking-capacity-icu.html'
  },
  {
    icon: '🚢',
    title: {
      zh: 'EXW vs FOB 贸易术语：南美进口商必读',
      en: 'EXW vs FOB Incoterms: What South American Buyers Need to Know',
      es: 'EXW vs FOB: Lo que los Importadores Sudamericanos Deben Saber'
    },
    desc: {
      zh: '成本、风险、责任逐项对比，选对贸易条款省下整柜运费。',
      en: 'Cost, risk and responsibility compared — choose the right Incoterm and save on freight.',
      es: 'Costo, riesgo y responsabilidad comparados — elija el Incoterm correcto y ahorre en flete.'
    },
    url: 'blog/exw-vs-fob-incoterms.html'
  },
  {
    icon: '⚠️',
    title: {
      zh: 'MCCB 选型 7 大常见错误（及避坑方法）',
      en: '7 Common MCCB Selection Mistakes (And How to Avoid Them)',
      es: '7 Errores Comunes al Elegir MCCB (y Cómo Evitarlos)'
    },
    desc: {
      zh: '分断能力不足、框架选错、忽视频率……逐个避坑。',
      en: 'Undersized breaking capacity, wrong frame size, ignoring frequency — avoid each one.',
      es: 'Capacidad de corte insuficiente, marco incorrecto, ignorar la frecuencia — evite cada uno.'
    },
    url: 'blog/mccb-selection-mistakes.html'
  },
  {
    icon: '☀️',
    title: {
      zh: '光伏直流断路器：如何为光伏系统选对 MCCB',
      en: 'DC Circuit Breakers for Solar: Choosing the Right MCCB for PV Systems',
      es: 'Interruptores DC para Solar: Cómo Elegir el MCCB Correcto para Sistemas FV'
    },
    desc: {
      zh: '直流与交流分断的区别，光伏汇流箱/电池保护的选型要点。',
      en: 'AC vs DC interruption, and how to spec the right breaker for combiner boxes and batteries.',
      es: 'Interrupción AC vs DC, y cómo especificar el interruptor correcto para cajas y baterías.'
    },
    url: 'blog/dc-circuit-breaker-solar.html'
  }
];

// ==================== PRODUCTS DATA ====================
const products = [
  {
    id: 'NF63-CW',
    image: 'assets/page_2.png',
    optimized: 'assets/optimized/page_2.jpg',
    name: 'NF63-CW 3P · 63A',
    nameEn: 'NF63-CW 3P · 63A',
    nameEs: 'NF63-CW 3P · 63A',
    namePt: 'NF63-CW 3P · 63A',
    subtitle: '无熔丝三相断路器',
    subtitleEn: 'No-Fuse 3-Phase Breaker',
    subtitleEs: 'Disyuntor Trifásico sin Fusibles',
    subtitlePt: 'Disjuntor Trifásico sem Fusíveis',
    specs: [
      '额定电压(Ue): AC 800V / 690V',
      '操作方式: 手动拨动 ON/OFF',
      '认证: CCC · CE',
      '目标市场: 巴西/阿根廷/智利/哥伦比亚/秘鲁'
    ],
    specsEn: [
      'Rated voltage (Ue): AC 800V / 690V',
      'Operation: Manual toggle ON/OFF',
      'Certifications: CCC · CE',
      'Target markets: Brazil/Argentina/Chile/Colombia/Peru'
    ],
    specsEs: [
      'Voltaje nominal (Ue): AC 800V / 690V',
      'Operación: Palanca manual ON/OFF',
      'Certificaciones: CCC · CE',
      'Mercados objetivo: Brasil/Argentina/Chile/Colombia/Perú'
    ],
    specsPt: ['Tensão nominal (Ue): AC 800V / 690V', 'Operação: Alavanca manual ON/OFF', 'Certificações: CCC · CE', 'Mercados-alvo: Brasil/Argentina/Chile/Colômbia/Perú'],
    tags: ['3P', '63A', 'IEC60947', 'CE'],
    badge: ''
  },
  {
    id: '150A',
    image: 'assets/page_3.png',
    optimized: 'assets/optimized/page_3.jpg',
    name: 'HIGH CURRENT 3P · 150A',
    nameEn: 'HIGH CURRENT 3P · 150A',
    nameEs: 'ALTA CORRIENTE 3P · 150A',
    namePt: 'ALTA CORRENTE 3P · 150A',
    subtitle: '大电流三相塑壳断路器',
    subtitleEn: 'High Current 3P MCCB',
    subtitleEs: 'MCCB Trifásico de Alta Corriente',
    subtitlePt: 'MCCB Trifásico de Alta Corrente',
    specs: [
      '额定电流(In): 150A',
      '极数: 3P 三极',
      '安装方式: 导轨 / 螺栓安装',
      '目标市场: 巴西/智利/秘鲁/哥伦比亚/阿根廷'
    ],
    specsEn: [
      'Rated current (In): 150A',
      'Poles: 3P',
      'Mounting: DIN rail / bolt',
      'Target markets: Brazil/Chile/Peru/Colombia/Argentina'
    ],
    specsEs: [
      'Corriente nominal (In): 150A',
      'Polos: 3P',
      'Montaje: Riel DIN / perno',
      'Mercados objetivo: Brasil/Chile/Perú/Colombia/Argentina'
    ],
    specsPt: ['Corrente nominal (In): 150A', 'Polos: 3P', 'Montagem: Trilho DIN / parafuso', 'Mercados-alvo: Brasil/Chile/Perú/Colômbia/Argentina'],
    tags: ['3P', '150A', '高分断', 'High Current'],
    badge: ''
  },
  {
    id: 'ABE103b',
    image: 'assets/page_3.png',
    optimized: 'assets/optimized/page_3.jpg',
    name: 'ABE 103b 3P · 63A',
    nameEn: 'ABE 103b 3P · 63A',
    nameEs: 'ABE 103b 3P · 63A',
    namePt: 'ABE 103b 3P · 63A',
    subtitle: '模块化塑壳断路器 · 100AF',
    subtitleEn: 'Modular MCCB · 100AF',
    subtitleEs: 'MCCB Modular · 100AF',
    subtitlePt: 'MCCB Modular · 100AF',
    specs: [
      '框架等级(AF): 100AF / 63A',
      '绝缘电压(Ui): 690V',
      '冲击耐压(Uimp): 6kV',
      'Icu @ 220/240V: 25kA / @ 380V: 14kA'
    ],
    specsEn: [
      'Frame size (AF): 100AF / 63A',
      'Insulation voltage (Ui): 690V',
      'Impulse withstand (Uimp): 6kV',
      'Icu @ 220/240V: 25kA / @ 380V: 14kA'
    ],
    specsEs: [
      'Tamaño de marco (AF): 100AF / 63A',
      'Voltaje de aislamiento (Ui): 690V',
      'Resistencia a impulsos (Uimp): 6kV',
      'Icu @ 220/240V: 25kA / @ 380V: 14kA'
    ],
    specsPt: ['Tamanho de moldura (AF): 100AF / 63A', 'Tensão de isolação (Ui): 690V', 'Resistência a impulso (Uimp): 6kV', 'Icu @ 220/240V: 25kA / @ 380V: 14kA'],
    tags: ['100AF', '3P', 'Modular', 'Push-to-Trip'],
    badge: ''
  },
  {
    id: 'ABE102b',
    image: 'assets/page_4.png',
    optimized: 'assets/optimized/page_4.jpg',
    name: 'ABE 102b 2P · 100A',
    nameEn: 'ABE 102b 2P · 100A',
    nameEs: 'ABE 102b 2P · 100A',
    namePt: 'ABE 102b 2P · 100A',
    subtitle: '两极塑壳断路器 · 100AF',
    subtitleEn: '2-Pole MCCB · 100AF',
    subtitleEs: 'MCCB Bipolar · 100AF',
    subtitlePt: 'MCCB Bipolar · 100AF',
    specs: [
      '框架等级(AF): 100AF / 100A',
      '极数: 2P 两极',
      'Icu @ AC 220/240V: 25kA',
      'Icu @ DC 250V: 5kA'
    ],
    specsEn: [
      'Frame size (AF): 100AF / 100A',
      'Poles: 2P',
      'Icu @ AC 220/240V: 25kA',
      'Icu @ DC 250V: 5kA'
    ],
    specsEs: [
      'Tamaño de marco (AF): 100AF / 100A',
      'Polos: 2P',
      'Icu @ AC 220/240V: 25kA',
      'Icu @ DC 250V: 5kA'
    ],
    specsPt: ['Tamanho de moldura (AF): 100AF / 100A', 'Polos: 2P', 'Icu @ AC 220/240V: 25kA', 'Icu @ DC 250V: 5kA'],
    tags: ['2P', '100A', 'DC Ready', '100AF'],
    badge: ''
  },
  {
    id: 'EZC100H',
    image: 'assets/page_5.png',
    optimized: 'assets/optimized/page_5.jpg',
    name: 'EZC100H 3P · 100A',
    nameEn: 'EZC100H 3P · 100A',
    nameEs: 'EZC100H 3P · 100A',
    namePt: 'EZC100H 3P · 100A',
    subtitle: '工业级高分断断路器 ⭐ 旗舰',
    subtitleEn: 'Industrial High-Breaking MCCB ⭐ Flagship',
    subtitleEs: 'MCCB Industrial de Alto Corte ⭐ Estrella',
    subtitlePt: 'MCCB Industrial de Alto Corte ⭐ Principal',
    specs: [
      'Ics @ 380/400/415V: 30kA',
      'Ics @ 220/230/240V: 100kA',
      '标准: IEC 60947-2 / JIS C8201-2-1',
      '应用: 钢铁/矿山/油气/数据中心主配电'
    ],
    specsEn: [
      'Ics @ 380/400/415V: 30kA',
      'Ics @ 220/230/240V: 100kA',
      'Standards: IEC 60947-2 / JIS C8201-2-1',
      'Applications: Steel/mining/oil & gas/data centers'
    ],
    specsEs: [
      'Ics @ 380/400/415V: 30kA',
      'Ics @ 220/230/240V: 100kA',
      'Normas: IEC 60947-2 / JIS C8201-2-1',
      'Aplicaciones: Acero/minería/petróleo y gas/centros de datos'
    ],
    specsPt: ['Ics @ 380/400/415V: 30kA', 'Ics @ 220/230/240V: 100kA', 'Normas: IEC 60947-2 / JIS C8201-2-1', 'Aplicações: Aço/mineração/petróleo e gás/data centers'],
    tags: ['100kA', '3P', '100A', 'Flagship'],
    badge: '旗舰'
  },
  {
    id: 'NF100-CS',
    image: 'assets/page_6.png',
    optimized: 'assets/optimized/page_6.jpg',
    name: 'NF100-CS 3P · 100A',
    nameEn: 'NF100-CS 3P · 100A',
    nameEs: 'NF100-CS 3P · 100A',
    namePt: 'NF100-CS 3P · 100A',
    subtitle: 'NO-FUSE BREAKER 高分断型',
    subtitleEn: 'No-Fuse High-Breaking Breaker',
    subtitleEs: 'Disyuntor sin Fusibles de Alto Corte',
    subtitlePt: 'Disjuntor sem Fusíveis de Alto Corte',
    specs: [
      '额定电压: AC 220V / 600V',
      'I.C. @ 220V: 25kA / @ 380V: 18kA',
      '操作方式: 中央手柄 ON/OFF/TRIP',
      '标准: IEC BS / NK 85T212'
    ],
    specsEn: [
      'Rated voltage: AC 220V / 600V',
      'I.C. @ 220V: 25kA / @ 380V: 18kA',
      'Operation: Central handle ON/OFF/TRIP',
      'Standards: IEC BS / NK 85T212'
    ],
    specsEs: [
      'Voltaje nominal: AC 220V / 600V',
      'I.C. @ 220V: 25kA / @ 380V: 18kA',
      'Operación: Palanca central ON/OFF/TRIP',
      'Normas: IEC BS / NK 85T212'
    ],
    specsPt: ['Tensão nominal: AC 220V / 600V', 'I.C. @ 220V: 25kA / @ 380V: 18kA', 'Operação: Alavanca central ON/OFF/TRIP', 'Normas: IEC BS / NK 85T212'],
    tags: ['3P', '100A', '高分断', 'No-Fuse'],
    badge: ''
  },
  {
    id: 'CompactNSX',
    image: 'assets/page_7.png',
    optimized: 'assets/optimized/page_7.jpg',
    name: 'Compact NSX',
    nameEn: 'Compact NSX',
    nameEs: 'Compact NSX',
    namePt: 'Compact NSX',
    subtitle: '紧凑型模块化断路器 · DIN导轨',
    subtitleEn: 'Compact Modular MCCB · DIN Rail',
    subtitleEs: 'MCCB Modular Compacto · Riel DIN',
    subtitlePt: 'MCCB Modular Compacto · Trilho DIN',
    specs: [
      '外观: 灰色紧凑外壳',
      '操作: 拨动式 O(OFF)/I(ON)',
      '安装: DIN导轨安装',
      '特点: 体积小巧 · 密集安装'
    ],
    specsEn: [
      'Appearance: Compact gray housing',
      'Operation: Toggle O(OFF)/I(ON)',
      'Mounting: DIN rail',
      'Features: Compact size · dense installation'
    ],
    specsEs: [
      'Aspecto: Carcasa gris compacta',
      'Operación: Palanca O(OFF)/I(ON)',
      'Montaje: Riel DIN',
      'Características: Tamaño compacto · instalación densa'
    ],
    specsPt: ['Aspecto: Carcaça cinza compacta', 'Operação: Alavanca O(OFF)/I(ON)', 'Montagem: Trilho DIN', 'Características: Tamanho compacto · instalação densa'],
    tags: ['Compact', 'DIN Rail', 'Residential', 'Commercial'],
    badge: ''
  },
  {
    id: 'CompactNSX-Caution',
    image: 'assets/page_8.png',
    optimized: 'assets/optimized/page_8.jpg',
    name: 'Compact NSX CAUTION',
    nameEn: 'Compact NSX CAUTION',
    nameEs: 'Compact NSX CAUTION',
    namePt: 'Compact NSX CAUTION',
    subtitle: '安全警示型紧凑断路器',
    subtitleEn: 'Safety Warning Compact MCCB',
    subtitleEs: 'MCCB Compacto con Advertencia de Seguridad',
    subtitlePt: 'MCCB Compacto com Aviso de Segurança',
    specs: [
      '外观: 灰色外壳 + 红色CAUTION警示条',
      '铭牌: 绿色参数标签',
      '安装: DIN导轨 / 螺栓安装',
      '应用: 工业现场、矿山、建筑工地、高海拔'
    ],
    specsEn: [
      'Appearance: Gray housing + red CAUTION strip',
      'Nameplate: Green parameter label',
      'Mounting: DIN rail / bolt',
      'Applications: Industrial, mining, construction, high altitude'
    ],
    specsEs: [
      'Aspecto: Carcasa gris + banda roja de PRECAUCIÓN',
      'Placa: Etiqueta verde de parámetros',
      'Montaje: Riel DIN / perno',
      'Aplicaciones: Industrial, minería, construcción, gran altitud'
    ],
    specsPt: ['Aspecto: Carcaça cinza + faixa vermelha de ATENÇÃO', 'Placa: Etiqueta verde de parâmetros', 'Montagem: Trilho DIN / parafuso', 'Aplicações: Industrial, mineração, construção, grande altitude'],
    tags: ['Safety', 'Industrial', 'Mining', 'CAUTION'],
    badge: ''
  },
  {
    id: 'NF125-S',
    image: 'assets/page_9.png',
    optimized: 'assets/optimized/page_9.jpg',
    name: 'NF125-S 3P · 160A',
    nameEn: 'NF125-S 3P · 160A',
    nameEs: 'NF125-S 3P · 160A',
    namePt: 'NF125-S 3P · 160A',
    subtitle: '标准塑壳断路器 · 125AF',
    subtitleEn: 'Standard MCCB · 125AF',
    subtitleEs: 'MCCB Estándar · 125AF',
    subtitlePt: 'MCCB Padrão · 125AF',
    specs: [
      '框架等级(AF): 125AF / 160A',
      '极数: 3P 三极',
      '安装方式: 导轨 / 螺栓安装',
      '目标市场: 巴西/智利/阿根廷/哥伦比亚'
    ],
    specsEn: [
      'Frame size (AF): 125AF / 160A',
      'Poles: 3P',
      'Mounting: DIN rail / bolt',
      'Target markets: Brazil/Chile/Argentina/Colombia'
    ],
    specsEs: [
      'Tamaño de marco (AF): 125AF / 160A',
      'Polos: 3P',
      'Montaje: Riel DIN / perno',
      'Mercados objetivo: Brasil/Chile/Argentina/Colombia'
    ],
    specsPt: [
      'Tamanho de moldura (AF): 125AF / 160A',
      'Polos: 3P',
      'Montagem: Trilho DIN / parafuso',
      'Mercados-alvo: Brasil/Chile/Argentina/Colômbia'
    ],
    tags: ['3P', '160A', '125AF', 'Standard'],
    badge: ''
  },

  // ==================== TERMINAL CONNECTORS ====================
  {
    id: 'TB-Series',
    image: 'assets/terminals/TB_多规格1.5-16mm²_05.jpg',
    optimized: 'assets/terminals/TB_多规格1.5-16mm²_05.jpg',
    name: 'TB 条形端子系列',
    nameEn: 'TB Barrier Terminal Block Series',
    nameEs: 'Serie TB Terminal de Barrera',
    namePt: 'Série TB Terminal de Barreira',
    subtitle: '1.5～16mm² · DIN导轨式',
    subtitleEn: '1.5～16mm² · DIN-Rail Mount',
    subtitleEs: '1.5～16mm² · Montaje Riel DIN',
    subtitlePt: '1.5～16mm² · Trilho DIN',
    specs: [
      '线径范围: 1.5mm² / 4mm² / 6mm² / 16mm²',
      '材质: 镀锡纯铜',
      '安装方式: DIN导轨卡扣',
      '规格: TB-1504 / TB-1506 / TB-1506L',
      '目标市场: 巴西/智利/秘鲁/哥伦比亚'
    ],
    specsEn: [
      'Wire range: 1.5mm² / 4mm² / 6mm² / 16mm²',
      'Material: Tin-plated pure copper',
      'Mounting: DIN-rail snap-on',
      'Models: TB-1504 / TB-1506 / TB-1506L',
      'Target markets: Brazil/Chile/Peru/Colombia'
    ],
    specsEs: [
      'Rango de cable: 1.5mm² / 4mm² / 6mm² / 16mm²',
      'Material: Cobre puro estañado',
      'Montaje: Riel DIN',
      'Modelos: TB-1504 / TB-1506 / TB-1506L',
      'Mercados: Brasil/Chile/Perú/Colombia'
    ],
    specsPt: ['Faixa de cabo: 1.5mm² / 4mm² / 6mm² / 16mm²', 'Material: Cobre puro estanhado', 'Montagem: Trilho DIN', 'Modelos: TB-1504 / TB-1506 / TB-1506L', 'Mercados-alvo: Brasil/Chile/Perú/Colômbia'],
    tags: ['DIN-Rail', 'Tinned Copper', '1.5-16mm²'],
    badge: ''
  },
  {
    id: 'BT-Series',
    image: 'assets/terminals/BT_预绝缘管形1.5-6mm²_12.jpg',
    optimized: 'assets/terminals/BT_预绝缘管形1.5-6mm²_12.jpg',
    name: 'BT 预绝缘管形端子',
    nameEn: 'BT Pre-Insulated Ferrule Series',
    nameEs: 'Serie BT Terminal Tubular Preaislado',
    namePt: 'Série BT Terminal Tubular Pré-isolado',
    subtitle: '1.5～6mm² · 预绝缘 · 10mm²大截面',
    subtitleEn: '1.5～6mm² · Pre-insulated · 10mm² large cross-section',
    subtitleEs: '1.5～6mm² · Preaislado · 10mm² sección grande',
    subtitlePt: '1.5～6mm² · Pré-isolado · 10mm² seção grande',
    specs: [
      '线径范围: 1.5mm² / 2.5mm² / 4mm² / 6mm² / 10mm²',
      '类型: 预绝缘管形 / 裸管形',
      '材质: 镀锡纯铜 + PVC绝缘套',
      '规格: BT-1510 / BT-1516 / BT预绝缘',
      '认证: CE / RoHS'
    ],
    specsEn: [
      'Wire range: 1.5mm² / 2.5mm² / 4mm² / 6mm² / 10mm²',
      'Type: Pre-insulated / Bare ferrule',
      'Material: Tin-plated copper + PVC sleeve',
      'Models: BT-1510 / BT-1516 / BT pre-insulated',
      'Certifications: CE / RoHS'
    ],
    specsEs: [
      'Rango: 1.5mm² / 2.5mm² / 4mm² / 6mm² / 10mm²',
      'Tipo: Preaislado / Tubular desnudo',
      'Material: Cobre estañado + funda PVC',
      'Modelos: BT-1510 / BT-1516 / BT preaislado',
      'Certificaciones: CE / RoHS'
    ],
    specsPt: ['Faixa: 1.5mm² / 2.5mm² / 4mm² / 6mm² / 10mm²', 'Tipo: Pré-isolado / Tubular nu', 'Material: Cobre estanhado + manga PVC', 'Modelos: BT-1510 / BT-1516 / BT pré-isolado', 'Certificações: CE / RoHS'],
    tags: ['Ferrule', 'Pre-insulated', 'CE/RoHS'],
    badge: ''
  },
  {
    id: 'RV-Series',
    image: 'assets/terminals/RV_叉形绝缘端子1.5-10mm²_19.jpg',
    optimized: 'assets/terminals/RV_叉形绝缘端子1.5-10mm²_19.jpg',
    name: 'RV 叉形绝缘端子',
    nameEn: 'RV Fork Insulated Terminal Series',
    nameEs: 'Serie RV Terminal de Horquilla Aislado',
    namePt: 'Série RV Terminal de Garfo Isolado',
    subtitle: '1.5～10mm² · 叉形 · 多色区分',
    subtitleEn: '1.5～10mm² · Fork type · Color-coded',
    subtitleEs: '1.5～10mm² · Horquilla · Código de colores',
    subtitlePt: '1.5～10mm² · Garfo · Código de cores',
    specs: [
      '线径范围: 1.5mm² / 2.5mm² / 6mm² / 10mm²',
      '颜色区分: 红(1.5) / 蓝(2.5) / 黄(6) / 红(10)',
      '材质: 镀锡纯铜 + PA66绝缘',
      '规格: RV-1510 / RV叉形绝缘',
      '认证: CE / RoHS'
    ],
    specsEn: [
      'Wire range: 1.5mm² / 2.5mm² / 6mm² / 10mm²',
      'Color code: Red(1.5) / Blue(2.5) / Yellow(6) / Red(10)',
      'Material: Tin-plated copper + PA66 insulation',
      'Models: RV-1510 / RV fork insulated',
      'Certifications: CE / RoHS'
    ],
    specsEs: [
      'Rango: 1.5mm² / 2.5mm² / 6mm² / 10mm²',
      'Código de color: Rojo(1.5) / Azul(2.5) / Amarillo(6) / Rojo(10)',
      'Material: Cobre estañado + PA66',
      'Modelos: RV-1510 / RV horquilla aislada',
      'Certificaciones: CE / RoHS'
    ],
    specsPt: ['Faixa: 1.5mm² / 2.5mm² / 6mm² / 10mm²', 'Código de cor: Vermelho(1.5) / Azul(2.5) / Amarelo(6) / Vermelho(10)', 'Material: Cobre estanhado + PA66', 'Modelos: RV-1510 / RV garfo isolado', 'Certificações: CE / RoHS'],
    tags: ['Fork', 'Color-coded', 'PA66'],
    badge: ''
  },
  {
    id: 'UK-Series',
    image: 'assets/terminals/UK_导轨端子排_31.jpg',
    optimized: 'assets/terminals/UK_导轨端子排_31.jpg',
    name: 'UK 导轨端子排',
    nameEn: 'UK DIN-Rail Terminal Block',
    nameEs: 'Serie UK Terminal Riel DIN',
    namePt: 'Série UK Terminal Trilho DIN',
    subtitle: '组合式多回路 · 工业控制柜首选',
    subtitleEn: 'Modular multi-circuit · Industrial control cabinets',
    subtitleEs: 'Modular multicircuito · Armarios de control industrial',
    subtitlePt: 'Modular multicircuito · Armários de controle industrial',
    specs: [
      '类型: 螺钉式接线端子排',
      '安装: DIN导轨卡扣式',
      '配件: 隔板 / 固定件 / 端板',
      '应用: 工业控制柜 / 配电箱 / 自动化设备',
      '规格: UK标准型 / UKH大截面10-35mm²'
    ],
    specsEn: [
      'Type: Screw-type terminal block',
      'Mounting: DIN-rail snap-on',
      'Accessories: Partition / Fixing / End plate',
      'Applications: Control cabinets / Distribution / Automation',
      'Models: UK standard / UKH large cross-section 10-35mm²'
    ],
    specsEs: [
      'Tipo: Terminal de tornillo',
      'Montaje: Riel DIN',
      'Accesorios: Separador / Fijación / Placa final',
      'Aplicaciones: Armarios de control / Distribución / Automatización',
      'Modelos: UK estándar / UKH sección grande 10-35mm²'
    ],
    specsPt: ['Tipo: Terminal de parafuso', 'Montagem: Trilho DIN', 'Acessórios: Separador / Fixação / Placa final', 'Aplicações: Armários de controle / Distribuição / Automação', 'Modelos: UK padrão / UKH seção grande 10-35mm²'],
    tags: ['DIN-Rail', 'Screw-type', 'Industrial', '10-35mm²'],
    badge: ''
  },
  {
    id: 'PD-Series',
    image: 'assets/terminals/PD_插拔式端子_26.jpg',
    optimized: 'assets/terminals/PD_插拔式端子_26.jpg',
    name: 'PD 插拔式端子',
    nameEn: 'PD Pluggable Terminal Series',
    nameEs: 'Serie PD Terminal Enchufable',
    namePt: 'Série PD Terminal Encaixável',
    subtitle: '插拔式连接 · PCB连接器',
    subtitleEn: 'Pluggable connection · PCB connector',
    subtitleEs: 'Conexión enchufable · Conector PCB',
    subtitlePt: 'Conexão encaixável · Conector PCB',
    specs: [
      '类型: 插拔式接线端子 / PCB连接器',
      '连接方式: 螺钉压接 / 弹簧接线',
      '安装: PCB焊接 / DIN导轨',
      '应用: 电路板 / 控制系统 / 自动化设备',
      '特点: 快速插拔 · 维护方便'
    ],
    specsEn: [
      'Type: Pluggable terminal / PCB connector',
      'Connection: Screw / Spring cage',
      'Mounting: PCB solder / DIN-rail',
      'Applications: Circuit boards / Control systems / Automation',
      'Features: Quick disconnect · Easy maintenance'
    ],
    specsEs: [
      'Tipo: Terminal enchufable / Conector PCB',
      'Conexión: Tornillo / Resorte',
      'Montaje: Soldadura PCB / Riel DIN',
      'Aplicaciones: Circuitos / Control / Automatización',
      'Características: Conexión rápida · Fácil mantenimiento'
    ],
    specsPt: ['Tipo: Terminal encaixável / Conector PCB', 'Conexão: Parafuso / Mola', 'Montagem: Solda PCB / Trilho DIN', 'Aplicações: Circuitos / Controle / Automação', 'Características: Conexão rápida · Fácil manutenção'],
    tags: ['Pluggable', 'PCB', 'Quick-disconnect'],
    badge: ''
  },
  {
    id: 'GTJ-Grounding',
    image: 'assets/terminals/GTJ_黄铜接地端子_30.jpg',
    optimized: 'assets/terminals/GTJ_黄铜接地端子_30.jpg',
    name: 'GTJ 黄铜接地端子',
    nameEn: 'GTJ Brass Grounding Terminal',
    nameEs: 'GTJ Terminal de Tierra de Latón',
    namePt: 'GTJ Terminal de Terra de Latão',
    subtitle: '专用接地端子 · 安全防护',
    subtitleEn: 'Dedicated grounding terminal · Safety protection',
    subtitleEs: 'Terminal de tierra dedicado · Protección segura',
    subtitlePt: 'Terminal de terra dedicado · Proteção segura',
    specs: [
      '材质: 黄铜 / 镀锡黄铜',
      '功能: 专用接地连接',
      '安装: DIN导轨式',
      '颜色: 绿/黄双色标识',
      '标准: IEC 60947-7-2'
    ],
    specsEn: [
      'Material: Brass / Tin-plated brass',
      'Function: Dedicated grounding connection',
      'Mounting: DIN-rail',
      'Color: Green/Yellow identification',
      'Standard: IEC 60947-7-2'
    ],
    specsEs: [
      'Material: Latón / Latón estañado',
      'Función: Conexión de tierra dedicada',
      'Montaje: Riel DIN',
      'Color: Identificación verde/amarillo',
      'Norma: IEC 60947-7-2'
    ],
    specsPt: ['Material: Latão / Latão estanhado', 'Função: Conexão de terra dedicada', 'Montagem: Trilho DIN', 'Cor: Identificação verde/amarelo', 'Norma: IEC 60947-7-2'],
    tags: ['Grounding', 'Brass', 'IEC60947-7-2', 'Safety'],
    badge: ''
  },
  {
    id: 'Terminals-Overview',
    image: 'assets/terminals/全家福全系列陈列_50.jpg',
    optimized: 'assets/terminals/全家福全系列陈列_50.jpg',
    name: '端子全家福 · 全系列展示',
    nameEn: 'Terminal Full Range Overview',
    nameEs: 'Gama Completa de Terminales',
    namePt: 'Linha Completa de Terminais',
    subtitle: 'IP65 · 镀锡纯铜 · 价格仅为Wago/Phoenix的1/2～1/3',
    subtitleEn: 'IP65 · Tin-plated copper · 2-3× cheaper than Wago/Phoenix Contact',
    subtitleEs: 'IP65 · Cobre estañado · 2-3× más barato que Wago/Phoenix Contact',
    subtitlePt: 'IP65 · Cobre estanhado · 2-3× mais barato que Wago/Phoenix Contact',
    specs: [
      '防护等级: IP65 (防尘防水)',
      '材质: 镀锡纯铜 / 铝合金可选',
      '线径范围: 1.5 ~ 35mm²',
      '价格优势: 比Wago/Phoenix便宜2-3倍',
      '包装: 出口标准包装 + 标签'
    ],
    specsEn: [
      'Protection: IP65 (dust-proof, water-jet resistant)',
      'Material: Tin-plated copper / Aluminum alloy optional',
      'Wire range: 1.5 ~ 35mm²',
      'Price advantage: 2-3× cheaper than Wago/Phoenix Contact',
      'Packaging: Export-standard packaging + labeling'
    ],
    specsEs: [
      'Protección: IP65 (a prueba de polvo y agua)',
      'Material: Cobre estañado / Aleación de aluminio opcional',
      'Rango de cable: 1.5 ~ 35mm²',
      'Ventaja de precio: 2-3× más barato que Wago/Phoenix Contact',
      'Embalaje: Estándar de exportación + etiquetas'
    ],
    specsPt: ['Proteção: IP65 (à prova de pó e água)', 'Material: Cobre estanhado / Liga de alumínio opcional', 'Faixa de cabo: 1.5 ~ 35mm²', 'Vantagem de preço: 2-3× mais barato que Wago/Phoenix Contact', 'Embalagem: Padrão de exportação + etiquetas'],
    tags: ['IP65', 'Full Range', '2-3x Cheaper', 'Export'],
    badge: 'value'
  }
];

// ==================== STATE ====================
let currentLang = 'zh';

// ==================== RENDER PRODUCTS ====================
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  // Select the correct language fields
  const nameField = currentLang === 'zh' ? 'name' : currentLang === 'en' ? 'nameEn' : currentLang === 'es' ? 'nameEs' : 'namePt';
  const subtitleField = currentLang === 'zh' ? 'subtitle' : currentLang === 'en' ? 'subtitleEn' : currentLang === 'es' ? 'subtitleEs' : 'subtitlePt';
  const specField = currentLang === 'zh' ? 'specs' : currentLang === 'en' ? 'specsEn' : currentLang === 'es' ? 'specsEs' : 'specsPt';
  const btnText = translations[currentLang].productBtn;
  const badgeText = currentLang === 'zh' ? '旗舰' : currentLang === 'en' ? 'Flagship' : currentLang === 'es' ? 'Estrella' : 'Principal';
  const valueBadgeText = currentLang === 'zh' ? '性价比' : currentLang === 'en' ? 'Best Value' : currentLang === 'es' ? 'Mejor Valor' : 'Melhor Custo-Benefício';

  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-image" data-img="${p.image}">
        ${p.badge === 'value' ? `<span class="product-badge">${valueBadgeText}</span>` : p.badge ? `<span class="product-badge">${badgeText}</span>` : ''}
        <img src="${p.optimized || p.image}" alt="${p[nameField]}" loading="lazy">
      </div>
      <div class="product-info">
        <h3>${p[nameField]}</h3>
        <p class="product-subtitle">${p[subtitleField]}</p>
        <ul class="product-specs">
          ${p[specField].map(s => `<li>${s}</li>`).join('')}
        </ul>
        <div class="product-tags">
          ${p.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <a href="#contact" class="product-btn" data-product="${p.id}">${btnText}</a>
      </div>
    </div>
  `).join('');

  // Rebind lightbox events
  document.querySelectorAll('.product-image').forEach(el => {
    el.addEventListener('click', () => openLightbox(el.dataset.img));
  });

  // Rebind product select on buttons
  document.querySelectorAll('.product-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const pid = btn.dataset.product;
      const select = document.getElementById('product');
      if (select && pid) select.value = pid;
    });
  });
}

// ==================== RENDER VIDEO SCRIPTS ====================
function renderVideoScripts() {
  const grid = document.getElementById('videoScriptsGrid');
  grid.innerHTML = videoScripts.map(v => `
    <div class="content-card">
      <span class="content-card-icon">${v.icon}</span>
      <h4 class="content-card-title">${v.title[currentLang]}</h4>
      <p class="content-card-desc">${v.desc[currentLang]}</p>
      <div class="content-card-tags">
        ${v.tags.map(t => `<span class="content-card-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// ==================== RENDER KNOWLEDGE CARDS ====================
function renderKnowledgeCards() {
  const grid = document.getElementById('knowledgeGrid');
  grid.innerHTML = knowledgeCards.map(k => `
    <div class="content-card">
      <span class="content-card-icon">${k.icon}</span>
      <h4 class="content-card-title">${k.title[currentLang]}</h4>
      <p class="content-card-desc">${k.desc[currentLang]}</p>
      <div class="content-card-tags">
        ${k.tags.map(t => `<span class="content-card-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// ==================== RENDER FAQ (NEW 2026-08-24) ====================
function renderFAQ() {
  const list = document.getElementById('faqList');
  if (!list) return;
  list.innerHTML = faqData.map((faq, i) => `
    <div class="faq-item">
      <button class="faq-question" aria-expanded="false" id="faq-q-${i}">
        <span class="faq-q-text">${tr(faq.q)}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer" id="faq-a-${i}">
        <p>${tr(faq.a)}</p>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-question').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.querySelector('.faq-icon').textContent = '+';
      });
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.faq-icon').textContent = '−';
        const answerId = btn.id.replace('faq-q-', 'faq-a-');
        document.getElementById(answerId).classList.add('open');
      }
    });
  });
}

// ==================== RENDER CUSTOMER CASES (NEW 2026-08-24) ====================
function renderCases() {
  const grid = document.getElementById('casesGrid');
  if (!grid) return;
  grid.innerHTML = customerCases.map(c => `
    <div class="case-card">
      <div class="case-header">
        <span class="case-flag">${c.flag}</span>
        <div>
          <h3 class="case-company">${c.company}</h3>
          <span class="case-country">${tr(c.country)}</span>
        </div>
        <span class="case-status">${tr(c.status)}</span>
      </div>
      <p class="case-story">${tr(c.story)}</p>
      <div class="case-product">
        <strong>${tr(c.product)}:</strong>
        <span>${c.productName}</span>
      </div>
    </div>
  `).join('');
}

// ==================== RENDER BLOG (NEW 2026-08-24) ====================
function renderBlog() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;
  grid.innerHTML = blogData.map(b => `
    <a class="blog-card" href="${b.url}">
      <span class="blog-card-icon">${b.icon}</span>
      <h4 class="blog-card-title">${tr(b.title)}</h4>
      <p class="blog-card-desc">${tr(b.desc)}</p>
      <span class="blog-card-link">${translations[currentLang].blogReadMore} →</span>
    </a>
  `).join('');
}

// ==================== RENDER SPEC TABLE (NEW 2026-08-09) ====================
function tr(v) {
  return (v && typeof v === 'object') ? (v[currentLang] || v.es || v.en || v.zh) : v;
}

function renderSpecTable() {
  const body = document.getElementById('specTableBody');
  if (!body) return;
  const t = translations[currentLang];
  const head = document.getElementById('specTableHead');
  if (head) {
    head.innerHTML = `<tr>
      <th>${t.specColModel}</th>
      <th>${t.specColFrame}</th>
      <th>${t.specColCurrent}</th>
      <th>${t.specColPoles}</th>
      <th>${t.specColBreaking}</th>
      <th>${t.specColMarket}</th>
    </tr>`;
  }
  body.innerHTML = specTable.map(r => `<tr>
      <td data-label="${t.specColModel}"><strong>${tr(r.model)}</strong></td>
      <td data-label="${t.specColFrame}">${tr(r.frame)}</td>
      <td data-label="${t.specColCurrent}">${tr(r.current)}</td>
      <td data-label="${t.specColPoles}">${tr(r.poles)}</td>
      <td data-label="${t.specColBreaking}">${tr(r.icu)}</td>
      <td data-label="${t.specColMarket}">${tr(r.market)}</td>
    </tr>`).join('');
}

// ==================== LANGUAGE SWITCHING ====================
function updateLanguage(lang) {
  currentLang = lang;
  // Update html lang attribute
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;

  // Update active button state
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update all data-key elements
  const dict = translations[lang];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key;
    if (dict[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.hasAttribute('placeholder')) {
          el.placeholder = dict[key];
        }
      } else if (el.tagName === 'OPTION') {
        el.textContent = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // Re-render dynamic content
  renderProducts();
  renderSpecTable();
  renderFAQ();
  renderCases();
  renderVideoScripts();
  renderKnowledgeCards();
  renderBlog();
}

// ==================== LIGHTBOX ====================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.querySelector('.lightbox-close');

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// ==================== MOBILE MENU ====================
const menuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('active');
});

// ==================== LANGUAGE BUTTON BINDING ====================
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => updateLanguage(btn.dataset.lang));
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      mainNav.classList.remove('active');
    }
  });
});

// ==================== FORM SUBMISSION ====================
const form = document.getElementById('inquiryForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const company = data.get('company');
  const email = data.get('email');
  const whatsapp = data.get('whatsapp');
  const product = data.get('product');
  const message = data.get('message');

  // Build mailto with trilingual subject/body
  const subject = `${translations[currentLang].formSubject} - ${company}`;
  const body = `${name}: ${name}\n${translations[currentLang].labelCompany}: ${company}\n${translations[currentLang].labelEmail}: ${email}\nWhatsApp: ${whatsapp}\n${translations[currentLang].labelProduct}: ${product}\n${translations[currentLang].labelMessage}:\n${message}`;

  // Use updated email address
  window.location.href = `mailto:liujie@yqduoquan.cn?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  alert(translations[currentLang].formThanks);
  form.reset();
});

// ==================== HEADER SCROLL EFFECT ====================
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// ==================== INITIALIZE ====================
updateLanguage('zh');