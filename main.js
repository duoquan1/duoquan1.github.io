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
    productsDesc: '8款MCCB塑壳断路器 + MCB微型断路器 + DIN导轨接线端子，覆盖全场景需求',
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
    factoryAddress: '浙江省乐清市柳市镇高四村',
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
    formThanks: '询盘已提交，我们将尽快联系您！'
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
    productsDesc: '8 MCCB series + MCB breakers + DIN-rail terminal connectors for full-scenario coverage',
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
    formThanks: 'Inquiry submitted. We will contact you soon!'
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
    productsDesc: '8 series MCCB + MCB + terminales DIN para cobertura total',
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
    formThanks: 'Consulta enviada. ¡Nos pondremos en contacto pronto!'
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
    productsDesc: '8 séries MCCB + MCB + terminais DIN para cobertura total',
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
    formThanks: 'Consulta enviada. Entraremos em contato em breve!'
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
  renderVideoScripts();
  renderKnowledgeCards();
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