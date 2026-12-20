import type { Strings } from './en.ts';

const n = (value: number) => value.toLocaleString('vi');

const purpose: Strings['purpose'] = {
  digestion: 'tiêu hóa',
  sleep: 'giấc ngủ',
  mood: 'căng thẳng và tâm trạng',
  immunity: 'miễn dịch',
  respiratory: 'ho và cảm lạnh',
  skin: 'da và vết thương',
  pain: 'đau nhức xương khớp',
  heart: 'tim mạch',
  cognition: 'trí nhớ và sự tập trung',
  urinary: 'bàng quang và tuyến tiền liệt',
  energy: 'sức bền và năng lượng',
  metabolic: 'đường huyết và mỡ máu',
};

export const vi: Strings = {
  locale: 'vi',
  siteTitle: 'Simples: cây thuốc và nấm dược liệu',
  pageTitle: (common, latin) => `${common} (${latin}) | Simples`,

  nav: {
    main: 'Chính',
    allSpecies: 'Tất cả các loài',
    about: 'Giới thiệu và nguồn',
    setLocation: 'Chọn vị trí của tôi',
    language: 'Ngôn ngữ',
  },

  footer: {
    disclaimer:
      'Simples là tài liệu tham khảo, không phải lời khuyên y tế. Hãy hỏi bác sĩ hoặc dược sĩ trước khi dùng bất kỳ cây hay nấm nào làm thuốc, nhất là khi bạn đang mang thai hoặc đang dùng thuốc khác. Đừng bao giờ ăn thứ gì bạn không nhận dạng được chắc chắn.',
    sources:
      'Ghi nhận quanh bạn lấy từ iNaturalist, bản đồ phân bố từ GBIF, hình cấu trúc từ PubChem.',
    creditsLink: 'Nguồn và ghi công ảnh',
  },

  notFound: {
    title: 'Trang này không tồn tại',
    body: 'Có thể địa chỉ bị gõ sai, hoặc loài này đã được đổi tên.',
    link: 'Xem tất cả các loài',
  },

  kind: { plant: 'Cây', mushroom: 'Nấm' },
  tags: { medicine: 'Làm thuốc', food: 'Thực phẩm', needsCare: 'Cần thận trọng' },

  purpose,
  evidence: {
    trials: {
      short: 'Thử nghiệm trên người',
      long: 'Nhiều thử nghiệm có đối chứng trên người cho kết quả cùng hướng.',
    },
    early: {
      short: 'Thử nghiệm ban đầu',
      long: 'Đã có thử nghiệm trên người nhưng còn nhỏ, ít hoặc cho kết quả trái ngược nhau.',
    },
    traditional: {
      short: 'Dùng theo truyền thống',
      long: 'Được dùng từ lâu đời, nhiều nhất mới có nghiên cứu trong phòng thí nghiệm hoặc trên động vật.',
    },
  },
  continent: {
    europe: 'châu Âu',
    asia: 'châu Á',
    africa: 'châu Phi',
    'north-america': 'Bắc Mỹ',
    'south-america': 'Nam Mỹ',
    oceania: 'châu Đại Dương',
  },
  caution: {
    low: 'Phần lớn mọi người dùng không gặp vấn đề',
    medium: 'Dùng thận trọng',
    high: 'Hỏi bác sĩ hoặc dược sĩ trước',
  },
  risk: {
    deadly: 'Chết người',
    toxic: 'Có độc',
    irritant: 'Gây kích ứng',
    harmless: 'Vô hại',
  },
  foodRating: {
    choice: 'Ăn rất ngon',
    good: 'Ăn ngon',
    minor: 'Ăn được, ít dùng',
  },
  monthLetters: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  monthNames: [
    'Tháng 1',
    'Tháng 2',
    'Tháng 3',
    'Tháng 4',
    'Tháng 5',
    'Tháng 6',
    'Tháng 7',
    'Tháng 8',
    'Tháng 9',
    'Tháng 10',
    'Tháng 11',
    'Tháng 12',
  ],

  finder: {
    label: 'Tìm một loài',
    lead: 'Cho tôi xem ',
    beforeUse: ' ',
    beforePurpose: ', dùng cho ',
    beforeWhere: ', mọc ',
    kindLabel: 'Cây, nấm hoặc cả hai',
    kindAll: 'cây và nấm',
    kindPlant: 'cây',
    kindMushroom: 'nấm',
    useLabel: 'Dùng làm thuốc, làm thực phẩm, hoặc cả hai',
    useAny: 'làm thuốc hoặc ăn được',
    useMedicine: 'làm thuốc',
    useFood: 'ăn được',
    purposeLabel: 'Nhu cầu sức khỏe',
    purposeAny: 'mọi nhu cầu',
    purposes: purpose,
    whereLabel: 'Nơi mọc',
    anywhere: 'ở mọi nơi',
    nearMe: 'gần tôi',
    inContinent: (continent) => `ở ${continent}`,
    search: 'Tìm theo tên, họ hoặc hoạt chất',
    trialsOnly: 'Chỉ những công dụng đã có thử nghiệm trên người',
    noPlace: 'Hãy chọn vị trí của bạn để xem những loài đã được ghi nhận quanh đó.',
    counting: (radius, place) => `Đang đếm số ghi nhận trong bán kính ${radius} km quanh ${place}…`,
    countError:
      'iNaturalist không phản hồi nên chưa có số liệu ghi nhận quanh bạn; tạm hiển thị tất cả các loài.',
    nearFirst: (radius, place, region) =>
      `Xếp trước là các loài được ghi nhận trong bán kính ${radius} km quanh ${place}, sau đó là trong bán kính ${region} km.`,
    regionOnly: (radius, place, region) =>
      `Chưa có loài nào trong bộ sưu tập được ghi nhận trong bán kính ${radius} km quanh ${place}, nên đây là những loài được ghi nhận trong bán kính ${region} km.`,
    volunteers:
      'Đây là các lần bắt gặp do tình nguyện viên ghi lại trên iNaturalist. Ở những nơi ít người ghi nhận, một loài không có trong danh sách vẫn có thể mọc ngay trên con phố nhà bạn.',
    changeLocation: 'Đổi vị trí',
    resultsLabel: 'Kết quả',
    count: (shown) => `${shown} loài`,
    countOf: (shown, total) => `${shown} trên ${total} loài.`,
    clear: 'Xóa bộ lọc',
    emptyTitle: 'Không có loài nào trong bộ sưu tập khớp với tất cả các điều kiện đó.',
    emptyNearTitle: (region) =>
      `Chưa có loài nào phù hợp được ghi nhận trong bán kính ${region} km quanh bạn.`,
    emptyHint: 'Hãy nới một phần của câu, hoặc ',
    emptyNearHint:
      'Điều đó chỉ có nghĩa là chưa ai ghi nhận trên iNaturalist, không có nghĩa là loài đó không mọc ở đây. Hãy đổi “gần tôi” thành một châu lục, hoặc ',
    clearInline: 'xóa bộ lọc',
  },

  plate: {
    photoToCome: 'Sẽ bổ sung ảnh',
    near: (count, radius) => `${n(count)} ghi nhận trong bán kính ${radius} km`,
    regionOnly: (count, radius, region) =>
      `Không có trong ${radius} km, ${n(count)} ghi nhận trong ${region} km`,
    none: (region) => `Không có ghi nhận nào trong ${region} km`,
  },

  location: {
    title: 'Bạn đang tìm ở đâu?',
    intro: 'Simples dùng vị trí này để đếm số ghi nhận đã xác nhận của từng loài quanh bạn.',
    current: 'Vị trí hiện tại:',
    useDevice: 'Dùng vị trí hiện tại của tôi',
    locating: 'Đang xác định vị trí…',
    myPosition: 'Vị trí của tôi',
    noGeolocation: 'Trình duyệt này không chia sẻ được vị trí. Hãy tìm một địa danh thay thế.',
    denied:
      'Trang này đang bị chặn quyền truy cập vị trí. Hãy cho phép trong trình duyệt, hoặc tìm một địa danh.',
    notFound: 'Không xác định được vị trí của bạn. Hãy tìm một địa danh thay thế.',
    searchLabel: 'Hoặc tìm một thành phố hay vùng',
    searchPlaceholder: 'Đà Lạt, Huế, Cần Thơ',
    search: 'Tìm',
    searching: 'Đang tìm…',
    searchError: 'Chức năng tìm địa danh không phản hồi. Hãy kiểm tra kết nối rồi tìm lại.',
    noResults: 'Không có địa danh nào tên như vậy. Hãy thử thành phố lớn gần nhất.',
    radius: 'Bán kính tìm kiếm',
    privacy:
      'Vị trí của bạn được làm tròn đến khoảng 1 km, gửi tới iNaturalist để đếm số ghi nhận, và chỉ lưu trong trình duyệt này.',
    forget: 'Xóa vị trí của tôi',
    close: 'Đóng',
  },

  gallery: {
    alt: (name, index, total) => `${name}, ảnh ${index} trên ${total}`,
    photoBy: 'Ảnh:',
    source: 'nguồn',
    show: (index, total) => `Xem ảnh ${index} trên ${total}`,
  },

  months: {
    harvest: 'tháng thu hái',
    nearby: (count) => `${n(count)} ghi nhận gần bạn`,
  },

  map: {
    dateNotGiven: 'Không rõ ngày',
    openRecord: 'Mở ghi nhận này trên iNaturalist',
    range: 'Phân bố',
  },

  species: {
    family: (kind, family) => `${kind}, họ ${family}`,
    confusedWith: 'Dễ nhầm với',
    and: ' và ',
    howToTell: 'Cách phân biệt',
    partsUsed: 'Bộ phận dùng',
    whereToLook: 'Tìm ở đâu',
    whenToGather: 'Thu hái khi nào',
    onThisPage: 'Trong trang này',
    tocUses: 'Công dụng',
    tocCompounds: 'Hoạt chất',
    tocWhere: 'Nơi mọc',
    tocIdentify: 'Nhận dạng',
    tocSafety: 'An toàn',
    tocBuy: 'Mua ở đâu',

    usesTitle: 'Dùng để làm gì',
    asMedicine: 'Làm thuốc',
    asFood: 'Làm thực phẩm',
    howTaken: 'Cách dùng:',
    partsEaten: 'Bộ phận ăn được',
    inKitchen: 'Trong bếp',
    notFoodPlant: 'Không dùng làm thực phẩm. Chỉ dùng dưới dạng chế phẩm.',
    notFoodMushroom:
      'Không dùng làm thực phẩm. Quá dai hoặc đắng; chỉ dùng dưới dạng chế phẩm.',
    evidenceKey: 'Cách đọc dấu mức độ bằng chứng',

    compoundsTitle: 'Thành phần hóa học',
    structureAlt: (name) => `Công thức cấu tạo của ${name}`,
    mixture: 'Hỗn hợp, không có một cấu trúc duy nhất',
    hazard: 'Nguy hại',
    foundIn: 'Có trong:',
    onPubchem: (name) => `${name} trên PubChem`,

    whereTitle: 'Nơi mọc',
    range: 'Phân bố',
    continents: 'Châu lục',
    nearYou: 'Gần bạn',
    nearPrompt: 'Hãy chọn vị trí để xem các ghi nhận đã xác nhận quanh bạn trên bản đồ.',
    nearLoading: (place) => `Đang tìm ghi nhận gần ${place}…`,
    nearError:
      'iNaturalist không phản hồi nên hiện chưa có số liệu ghi nhận quanh bạn. Hãy tải lại trang để thử lại.',
    nearCountRest: (_count, radius, place) =>
      `ghi nhận đã xác nhận trong bán kính ${radius} km quanh ${place}.`,
    cultivatedNote:
      'Loài này chủ yếu được trồng chứ ít khi mọc hoang, nên ít ghi nhận là bình thường.',
    absentNote:
      'Không có ghi nhận không chứng tỏ là loài này vắng mặt: có thể chỉ là chưa ai ghi lại. Hãy thử bán kính rộng hơn.',
    dotsNote: (shown) =>
      `Các chấm là ${shown} ghi nhận gần đây nhất có vị trí công khai. Ghi nhận cho biết nơi từng bắt gặp, không phải nơi bạn được phép hái: hãy kiểm tra quyền vào đất và quy định địa phương trước.`,
    changeLocationRadius: 'Đổi vị trí hoặc bán kính',
    mapView: 'Kiểu bản đồ',
    worldRange: 'Phân bố thế giới',
    nearMe: 'Gần tôi',
    captionNear:
      'Chấm: ghi nhận iNaturalist đã xác nhận nằm trong vòng tròn nét đứt. Chọn một chấm để xem ngày và địa điểm.',
    captionWorld: 'Ô từ tím đến vàng: mật độ ghi nhận lưu tại GBIF, vàng là nhiều nhất.',
    season: 'Mùa',
    southern: ', lùi sáu tháng cho nam bán cầu',
    legendHarvest: 'Các tháng thu hái thường lệ',
    legendRecords: 'Ghi nhận gần bạn theo tháng',

    identifyTitle: 'Cách nhận biết',
    keyFeatures: 'Đặc điểm chính',
    lookalikes: 'Loài dễ nhầm',
    noLookalikes:
      'Không có loài dễ nhầm đáng cảnh báo. Dù vậy, hãy đối chiếu đủ các đặc điểm nêu ở đây trước khi dùng.',

    safetyTitle: 'Trước khi dùng',
    avoid: 'Nên tránh',
    noAvoid: 'Chưa rõ nhóm nào cần tránh. Hãy bắt đầu với lượng nhỏ.',
    interactions: 'Tương tác thuốc',
    noInteractions: 'Chưa có tương tác nào được ghi nhận rõ.',

    buyTitle: 'Mua ở đâu',
    soldAs: 'Dạng bán',
    searchShop: 'Tìm trên sàn',
    freshNote: 'Chợ, cửa hàng rau củ và siêu thị, theo mùa',
    buyNote:
      'Các liên kết này mở trang tìm kiếm của từng sàn, không phải sản phẩm chúng tôi đã kiểm tra. Nên chọn người bán ghi rõ tên khoa học, bộ phận dùng và nơi trồng.',

    moreTitle: 'Đọc thêm',
    onWikipedia: (latin) => `${latin} trên Wikipedia`,
    onInat: 'Ảnh và ghi nhận trên iNaturalist',
    onGbif: 'Phân loại và phân bố trên GBIF',

    missingTitle: 'Không có loài nào ở địa chỉ này',
    missingBody: 'Có thể loài này đã được đổi tên.',
  },
};
