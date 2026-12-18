import type { SpeciesText } from '../types.ts';

export const viA: Record<string, SpeciesText> = {
  'stinging-nettle': {
    commonNames: ['Tầm ma gốc lạ', 'Tầm ma', 'Stinging nettle'],
    summary:
      'Cây thân thảo sống lâu năm, có lông ngứa, mọc trên đất màu mỡ đã bị xáo trộn. Ngọn non là loại rau nấu chín giàu khóang chất; lá và rễ được dùng riêng rẽ trong thuốc thảo dược.',
    partsUsed: ['Lá non', 'Rễ', 'Hạt'],
    medicinalUses: [
      {
        use: 'Cao chiết rễ cho các triệu chứng tiểu tiện do phì đại tuyến tiền liệt',
        preparation: 'Cao chiết rễ chuẩn hóa, thường phối hợp với cọ lùn (saw palmetto)',
      },
      {
        use: 'Lá cho chứng đau do thóai hóa khớp, uống dạng trà hoặc đắp lá tươi lên khớp',
        preparation: 'Trà lá, viên nang, hoặc lá tươi đắp ngoài da',
      },
      {
        use: 'Lá đông khô cho các triệu chứng viêm mũi dị ứng theo mùa',
        preparation: 'Viên nang lá đông khô',
      },
    ],
    food: {
      parts: 'Ngọn non, hái trước khi cây ra hoa',
      notes:
        'Chần hoặc phơi khô sẽ làm mất khả năng gây ngứa. Dùng như rau chân vịt trong súp, sốt pesto và nhân bánh. Bỏ lại lá già: sau khi cây ra hoa, lá sinh ra các tinh thể lạo xạo như sạn.',
    },
    compounds: [
      {
        name: 'Histamin',
        group: 'Amin sinh học',
        foundIn: 'Lông ngứa',
        effect:
          'Cùng với serotonin và acetylcholin, chất này gây ra cảm giác châm chích. Bị vô hiệu hóa bởi nhiệt và khi phơi khô.',
      },
      {
        name: 'Quercetin',
        group: 'Flavonoid',
        foundIn: 'Lá',
        effect:
          'Chống oxy hóa. Trong nghiên cứu phòng thí nghiệm, chất này làm ổn định tế bào mast, được cho là lý do của công dụng với viêm mũi dị ứng.',
      },
      {
        name: 'Beta-sitosterol',
        group: 'Sterol thực vật',
        foundIn: 'Rễ',
        effect:
          'Được cho là góp phần vào tác dụng trên tuyến tiền liệt: dùng riêng, chất này cải thiện dòng tiểu trong các thử nghiệm.',
      },
      {
        name: 'Axit caffeoylmalic',
        group: 'Axit phenolic',
        foundIn: 'Lá',
        effect: 'Hợp chất phenolic chính của lá. Chống viêm trong thử nghiệm phòng thí nghiệm.',
      },
    ],
    range: {
      native:
        'Châu Âu, vùng ôn đới châu Á và Bắc Phi. Đã mọc hoang hóa ở Bắc Mỹ và hầu hết các vùng ôn đới khác.',
      habitat: 'Đất giàu đạm: bờ rào, bờ sông, bìa rừng, sân trại, bãi đất hoang.',
      harvest: 'Ngọn non vào mùa xuân, trước khi ra hoa. Rễ vào mùa thu.',
    },
    identification: [
      'Lá mọc đối, hình tim, mép có răng cưa, trên thân bốn cạnh',
      'Phủ đầy lông ngứa',
      'Cụm hoa màu lục nhạt, rủ xuống như đuôi sóc, mọc từ nách lá',
    ],
    lookalikes: [
      {
        name: 'White dead-nettle',
        tell: 'Không gây ngứa. Hoa trắng hình mũ trùm, xếp thành vòng quanh thân.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ, ở liều dùng làm thuốc'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc lợi tiểu, thuốc huyết áp và thuốc tiểu đường',
        'Lá chứa nhiều vitamin K, làm giảm tác dụng của warfarin',
      ],
    },
    buy: ['lá khô', 'viên nang cao chiết rễ', 'hạt giống'],
  },
  'german-chamomile': {
    commonNames: ['Cúc La Mã', 'Dương cam cúc', 'German chamomile'],
    summary:
      'Loài cúc sống một năm mọc ở bờ ruộng, hoa có mùi táo. Là một trong những loại trà thảo mộc được uống nhiều nhất, dùng để làm dịu dạ dày và thần kinh.',
    partsUsed: ['Bông hoa'],
    medicinalUses: [
      {
        use: 'Cao chiết cho chứng rối loạn lo âu lan tỏa',
        preparation: 'Viên nang cao chiết chuẩn hóa',
      },
      {
        use: 'Trà uống trước khi ngủ cho chứng mất ngủ nhẹ',
        preparation: 'Trà, đậy nắp trong lúc hãm để giữ tinh dầu',
      },
      {
        use: 'Trà cho chứng đau quặn bụng, đầy hơi và bụng dạ khó chịu',
        preparation: 'Trà',
      },
      {
        use: 'Kem bôi hoặc gạc đắp lên vùng da bị kích ứng, viêm',
        preparation: 'Kem bôi, hoặc trà đặc để nguội dùng làm gạc đắp',
      },
    ],
    food: {
      parts: 'Bông hoa',
      notes: 'Dùng tươi hoặc khô để pha trà, nấu siro và ngâm tạo hương cho kem sữa.',
    },
    compounds: [
      {
        name: 'Apigenin',
        group: 'Flavonoid',
        foundIn: 'Hoa',
        effect:
          'Trong nghiên cứu phòng thí nghiệm, chất này gắn vào cùng các thụ thể ở não như nhóm thuốc benzodiazepin, được cho là cơ chế của tác dụng làm dịu.',
      },
      {
        name: 'Alpha-bisabolol',
        group: 'Ancol sesquiterpen',
        foundIn: 'Tinh dầu',
        effect: 'Chống viêm, làm dịu da và niêm mạc dạ dày.',
      },
      {
        name: 'Chamazulen',
        group: 'Azulen',
        foundIn: 'Tinh dầu chưng cất',
        effect:
          'Hình thành từ matricin trong quá trình chưng cất bằng hơi nước và làm tinh dầu có màu xanh lam đậm. Chống viêm.',
      },
      {
        name: 'Matricin',
        group: 'Lacton sesquiterpen',
        foundIn: 'Hoa',
        effect: 'Tiền chất không màu của chamazulen, bản thân cũng có tác dụng chống viêm.',
      },
    ],
    range: {
      native: 'Nam Âu, Đông Âu và Tây Á. Đã mọc hoang hóa khắp các vùng ôn đới.',
      habitat: 'Bờ ruộng canh tác, ven đường và bãi đất hoang trên đất nhẹ. Được trồng rộng rãi.',
      harvest: 'Bông hoa khi đã nở hết, từ cuối xuân đến mùa hè.',
    },
    identification: [
      'Hoa dạng cúc, tâm hoa màu vàng vồng lên, rỗng ruột khi cắt đôi',
      'Lá xẻ lông chim, mảnh như sợi chỉ',
      'Mùi táo ngọt khi vò nát',
    ],
    lookalikes: [
      {
        name: 'Scentless mayweed',
        tell: 'Tâm hoa đặc ruột và không có mùi.',
      },
      {
        name: 'Stinking chamomile',
        tell: 'Mùi khó chịu. Có thể làm phồng rộp da.',
      },
    ],
    safety: {
      avoidIf: ['Dị ứng với họ Cúc, như cỏ phấn hương hoặc hoa cúc'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc an thần',
        'Đã có báo cáo ca bệnh về tăng chảy máu khi dùng cùng warfarin',
      ],
    },
    buy: ['hoa khô', 'trà', 'tinh dầu', 'hạt giống'],
  },
  elder: {
    commonNames: ['Cơm cháy đen', 'Cơm cháy châu Âu', 'Elder'],
    summary:
      'Cây bụi mọc ở bờ rào, cho hai vụ thu hái: hoa màu kem vào đầu hè và quả đen vào mùa thu. Mọi bộ phận khác của cây đều độc.',
    partsUsed: ['Hoa', 'Quả chín, đã nấu'],
    medicinalUses: [
      {
        use: 'Siro hoặc cao chiết quả, dùng ngay khi có dấu hiệu đầu tiên của cảm lạnh hoặc cúm',
        preparation: 'Siro quả nấu chín, viên ngậm hoặc cao chiết chuẩn hóa',
      },
      {
        use: 'Trà hoa cơm cháy uống nóng để làm ra mồ hôi khi cảm lạnh kèm sốt',
        preparation: 'Trà hoa, thường pha cùng bạc hà Âu và cỏ thi',
      },
    ],
    food: {
      parts: 'Hoa, và quả chín sau khi nấu',
      notes:
        'Hoa dùng làm siro pha nước, bánh hoa tẩm bột chiên và rượu vang sủi. Nấu chín rồi lọc quả để làm siro, mứt và rượu. Tuyệt đối không ăn quả sống.',
    },
    compounds: [
      {
        name: 'Cyanidin 3-glucosid',
        group: 'Anthocyanin',
        foundIn: 'Quả',
        effect:
          'Sắc tố tím đậm. Trong nghiên cứu phòng thí nghiệm, anthocyanin của quả gắn vào protein bề mặt của virus cúm.',
      },
      {
        name: 'Rutin',
        group: 'Flavonoid',
        foundIn: 'Hoa',
        effect: 'Flavonoid chính của hoa. Chống oxy hóa; hỗ trợ thành các mạch máu nhỏ.',
      },
      {
        name: 'Axit chlorogenic',
        group: 'Axit phenolic',
        foundIn: 'Hoa và quả',
        effect: 'Chống oxy hóa, cũng có trong cà phê.',
      },
      {
        name: 'Sambunigrin',
        group: 'Glycosid sinh xyanua',
        foundIn: 'Lá, vỏ cây, hạt, quả xanh',
        effect:
          'Giải phóng xyanua khi được tiêu hóa, gây buồn nôn và nôn. Bị phân hủy khi nấu chín.',
      },
    ],
    range: {
      native: 'Châu Âu, Bắc Phi và Tây Á. Được du nhập vào Bắc Mỹ và vùng Úc – New Zealand.',
      habitat: 'Bờ rào, bìa rừng, bụi rậm và bãi đất hoang, nhất là trên đất màu mỡ.',
      harvest: 'Hoa vào cuối xuân và đầu hè. Quả vào cuối hè và mùa thu.',
    },
    identification: [
      'Cây bụi hoặc cây gỗ nhỏ, vỏ xốp như bần, có rãnh nứt, thân chứa đầy lõi xốp',
      'Lá gồm năm đến bảy lá chét có răng cưa, có mùi khó chịu khi bị dập',
      'Cụm hoa màu kem, đỉnh phẳng, sau đó là các chùm quả đen rủ xuống trên cuống đỏ',
    ],
    lookalikes: [
      {
        name: 'Cơm cháy lùn',
        tell: 'Không hóa gỗ: lụi tàn mỗi mùa đông. Chùm quả mọc thẳng đứng.',
      },
      {
        name: 'Cơm cháy đỏ',
        tell: 'Quả đỏ, mọc thành chùm hình nón.',
      },
    ],
    safety: {
      avoidIf: [
        'Quả sống, lá, vỏ cây hoặc thân: tất cả đều gây nôn',
        'Thai kỳ và cho con bú, do thiếu dữ liệu',
      ],
      interactions: ['Có thể làm giảm tác dụng của thuốc ức chế miễn dịch'],
    },
    buy: ['quả khô', 'siro', 'hoa khô', 'cây giống'],
  },
  'st-johns-wort': {
    commonNames: ['Cỏ thánh John', 'Ban Âu', 'St John’s wort'],
    summary:
      'Loài cây thảo hoa vàng của trảng cỏ khô, và là một trong số ít thuốc thảo dược có bằng chứng thử nghiệm vững chắc. Nó cũng tương tác với nhiều thuốc kê đơn hơn bất kỳ thảo dược nào khác.',
    partsUsed: ['Ngọn mang hoa'],
    medicinalUses: [
      {
        use: 'Cao chiết chuẩn hóa cho trầm cảm nhẹ đến vừa',
        preparation: 'Viên nén cao chiết chuẩn hóa, uống trong vài tuần',
      },
      {
        use: 'Dầu ngâm màu đỏ bôi lên vết bỏng nhẹ, vết trầy xước và chỗ đau dây thần kinh',
        preparation: 'Hoa tươi ngâm trong dầu, phơi nắng cho đến khi dầu chuyển sang màu đỏ',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Hyperforin',
        group: 'Phloroglucinol',
        foundIn: 'Hoa và quả nang còn xanh',
        effect:
          'Làm chậm quá trình tái hấp thu serotonin, dopamin và noradrenalin. Cũng kích hoạt các enzym gan, nguyên nhân của phần lớn các tương tác thuốc.',
      },
      {
        name: 'Hypericin',
        group: 'Naphthodianthron',
        foundIn: 'Các tuyến sẫm màu trên cánh hoa và lá',
        effect:
          'Sắc tố đỏ dùng để chuẩn hóa cao chiết. Ở liều cao làm da nhạy cảm hơn với ánh sáng.',
      },
      {
        name: 'Hyperosid',
        group: 'Flavonoid',
        foundIn: 'Hoa và lá',
        effect: 'Góp phần vào tác dụng chống trầm cảm trong các nghiên cứu trên động vật.',
      },
    ],
    range: {
      native:
        'Châu Âu, Tây Á và Bắc Phi. Là cỏ dại xâm lấn ở Bắc Mỹ, Úc, New Zealand và Nam Phi.',
      habitat: 'Trảng cỏ khô, ven đường, mái dốc đường sắt và khoảng trống trong rừng, nơi có nắng.',
      harvest: 'Ngọn mang hoa vào khoảng giữa mùa hè.',
    },
    identification: [
      'Soi lá ra ánh sáng sẽ thấy những chấm trong mờ, tức các “lỗ thủng”',
      'Hoa năm cánh màu vàng tươi, mép cánh có chấm đen',
      'Thân tròn có hai gờ nổi. Nụ vò nát làm ngón tay nhuốm màu đỏ tím.',
    ],
    lookalikes: [
      {
        name: 'Imperforate St John’s wort',
        tell: 'Thân vuông, lá có ít hoặc không có chấm trong mờ.',
      },
      {
        name: 'Common ragwort',
        tell: 'Cụm hoa dạng cúc và lá xẻ thùy sâu. Gây hại cho gan.',
      },
    ],
    safety: {
      avoidIf: [
        'Đang dùng bất kỳ thuốc kê đơn nào, cho đến khi dược sĩ đã kiểm tra',
        'Thai kỳ và cho con bú',
        'Rối loạn lưỡng cực: có thể gây khởi phát cơn hưng cảm',
      ],
      interactions: [
        'Làm thuốc tránh thai nội tiết kém tin cậy hơn',
        'Nguy hiểm khi dùng cùng thuốc chống trầm cảm: nguy cơ hội chứng serotonin',
        'Làm giảm nồng độ trong máu của warfarin, digoxin, thuốc điều trị HIV, thuốc chống thải ghép, một số thuốc hóa trị và nhiều thuốc khác',
      ],
      note: 'Có thể làm da nhạy cảm với ánh nắng, nhất là ở người da sáng màu.',
    },
    buy: ['viên uống chiết xuất chuẩn hóa', 'thảo dược khô', 'dầu ngâm'],
  },
  yarrow: {
    commonNames: ['Cỏ thi', 'Dương kỳ thảo', 'Yarrow'],
    summary:
      'Loài cây thảo dai sức, có mùi thơm, mọc ở bãi cỏ và đồng cỏ, lá xẻ như lông chim. Được đặt tên theo Achilles, người tương truyền đã dùng nó chữa vết thương cho binh lính.',
    partsUsed: ['Ngọn mang hoa', 'Lá'],
    medicinalUses: [
      {
        use: 'Lá tươi hoặc nước rửa trên vết đứt nhỏ và vết trầy xước để làm chậm chảy máu',
        preparation: 'Lá tươi giã dập, hoặc trà để nguội dùng làm nước rửa',
      },
      {
        use: 'Trà đắng cho chứng chán ăn và đau quặn nhẹ',
        preparation: 'Trà hoặc cồn thuốc trước bữa ăn',
      },
      {
        use: 'Trà nóng pha cùng hoa cơm cháy và bạc hà Âu khi cảm lạnh kèm sốt',
        preparation: 'Trà, uống nóng',
      },
    ],
    food: {
      parts: 'Lá non',
      notes:
        'Đắng và thơm. Cho vài lá non vào món salad, hoặc dùng thay hoa bia trong các công thức bia cổ.',
    },
    compounds: [
      {
        name: 'Chamazulen',
        group: 'Azulen',
        foundIn: 'Tinh dầu chưng cất của một số dòng',
        effect: 'Chống viêm. Cùng là hợp chất màu xanh lam như trong tinh dầu cúc La Mã.',
      },
      {
        name: 'Luteolin',
        group: 'Flavonoid',
        foundIn: 'Ngọn mang hoa',
        effect:
          'Làm giãn cơ ruột trong thử nghiệm phòng thí nghiệm, phù hợp với công dụng trị đau quặn.',
      },
      {
        name: 'Achillein',
        group: 'Alkaloid',
        foundIn: 'Lá',
        effect: 'Rút ngắn thời gian đông máu trong các thí nghiệm ban đầu trên động vật.',
      },
      {
        name: '1,8-Cineol',
        group: 'Monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Có mùi thơm và sát khuẩn nhẹ.',
      },
    ],
    range: {
      native: 'Vùng ôn đới châu Âu, châu Á và Bắc Mỹ.',
      habitat: 'Đồng cỏ, bãi cỏ, ven đường và trảng cỏ khô.',
      harvest: 'Ngọn mang hoa vào mùa hè. Lá từ mùa xuân đến mùa thu.',
    },
    identification: [
      'Lá xẻ lông chim thành rất nhiều thùy nhỏ li ti, vì thế có tên “nghìn lá”',
      'Cụm hoa đỉnh phẳng gồm nhiều bông hoa nhỏ màu trắng hoặc hồng',
      'Thân dai, hơi có lông tơ và mùi thơm nồng',
    ],
    lookalikes: [
      {
        name: 'Độc cần',
        tell: 'Thân rỗng, nhẵn không lông, có đốm tím, mùi hôi như chuột, và cụm hoa hình tán như chiếc ô.',
      },
      {
        name: 'Sneezewort',
        tell: 'Lá hẹp, không xẻ thùy, mép có răng cưa nhỏ.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ', 'Dị ứng với họ Cúc'],
      interactions: ['Liều cao có thể làm tăng tác dụng của thuốc chống đông máu'],
    },
    buy: ['thảo dược khô', 'cồn thuốc', 'hạt giống'],
  },
  dandelion: {
    commonNames: ['Bồ công anh', 'Bồ công anh Trung Quốc', 'Dandelion'],
    summary:
      'Loài cỏ dại quen thuộc nhất ở vùng ôn đới, ăn được từ rễ đến hoa. Lá là thuốc lợi tiểu truyền thống, rễ là vị đắng giúp tiêu hóa.',
    partsUsed: ['Lá', 'Rễ', 'Hoa'],
    medicinalUses: [
      {
        use: 'Lá làm thuốc lợi tiểu nhẹ',
        preparation: 'Trà lá hoặc cao chiết lá tươi',
      },
      {
        use: 'Rễ làm vị đắng để kích thích ăn ngon và tăng tiết mật',
        preparation: 'Rễ đun nhỏ lửa trong nước, hoặc cồn thuốc trước bữa ăn',
      },
    ],
    food: {
      parts: 'Lá, hoa và rễ',
      notes:
        'Lá non ăn salad (che kín cây một tuần để bớt đắng), hoa làm siro và rượu, rễ rang dùng thay cà phê.',
    },
    compounds: [
      {
        name: 'Taraxasterol',
        group: 'Triterpen',
        foundIn: 'Rễ và nhựa mủ trắng',
        effect: 'Chống viêm trong các nghiên cứu trên động vật.',
      },
      {
        name: 'Axit chicoric',
        group: 'Axit phenolic',
        foundIn: 'Lá',
        effect: 'Chống oxy hóa. Làm giảm đường huyết trong các nghiên cứu trên động vật.',
      },
      {
        name: 'Inulin',
        group: 'Chất xơ prebiotic',
        foundIn: 'Rễ, lên đến 40% vào mùa thu',
        effect: 'Đi xuống ruột già mà không bị tiêu hóa, tại đó nuôi các vi khuẩn có lợi.',
      },
      {
        name: 'Kali',
        group: 'Khóang chất',
        foundIn: 'Lá',
        effect: 'Hàm lượng cao khác thường, bù lại lượng kali mất đi do tác dụng lợi tiểu của cây.',
      },
    ],
    range: {
      native: 'Châu Âu và châu Á. Nay có mặt ở mọi châu lục trừ châu Nam Cực.',
      habitat: 'Bãi cỏ, đồng cỏ chăn thả, ven đường và hầu như mọi khoảng đất trống.',
      harvest: 'Lá vào đầu xuân, hoa vào mùa xuân, rễ vào mùa thu.',
    },
    identification: [
      'Lá mọc thành hình hoa thị, nhẵn không lông, mép xẻ nhọn như “răng sư tử”',
      'Mỗi cuống rỗng, không lá, không phân nhánh mang một bông hoa màu vàng',
      'Nhựa mủ trắng chảy ra từ bất kỳ chỗ nào bị bẻ gãy',
    ],
    lookalikes: [
      {
        name: 'Cat’s-ear',
        tell: 'Lá có lông, cuống hoa đặc ruột và phân nhánh.',
      },
    ],
    safety: {
      avoidIf: ['Tắc đường mật hoặc sỏi mật, đối với rễ', 'Dị ứng với họ Cúc'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc lợi tiểu và làm tăng nồng độ lithi',
        'Có thể làm giảm hấp thu kháng sinh nhóm quinolon',
      ],
    },
    buy: ['rễ khô', 'cà phê rễ rang', 'lá khô', 'hạt giống'],
  },
  'ribwort-plantain': {
    commonNames: ['Mã đề lá hẹp', 'Mã đề lá mác', 'Ribwort plantain'],
    summary:
      'Loài cây đồng cỏ có lá nổi gân, mọc ở bất cứ nơi nào cỏ được cắt hoặc bị giẫm đạp. Là vị thuốc ho kinh điển, và là chiếc lá nên tìm đến sau khi bị tầm ma châm.',
    partsUsed: ['Lá'],
    medicinalUses: [
      {
        use: 'Siro hoặc trà lá cho ho khan, ho do kích ứng và đau họng',
        preparation: 'Siro, hoặc trà pha bằng nước ấm thay vì nước sôi',
      },
      {
        use: 'Lá tươi vò nát đắp lên vết côn trùng đốt, vết tầm ma châm và vết đứt nhỏ',
        preparation: 'Nhai hoặc vò nát một chiếc lá sạch rồi giữ trên da',
      },
    ],
    food: {
      parts: 'Lá non và nụ hoa',
      notes: 'Lá non nấu chín ăn được nhưng nhiều xơ. Cụm hoa chưa nở có vị nấm.',
    },
    compounds: [
      {
        name: 'Aucubin',
        group: 'Iridoid glycosid',
        foundIn: 'Lá',
        effect:
          'Kháng khuẩn và chống viêm trong thử nghiệm phòng thí nghiệm. Mất đi nếu lá được phơi khô chậm và ngả nâu.',
      },
      {
        name: 'Acteosid',
        group: 'Phenylethanoid',
        foundIn: 'Lá',
        effect: 'Chống oxy hóa và chống viêm.',
      },
      {
        name: 'Chất nhầy',
        group: 'Polysaccharid',
        foundIn: 'Lá và hạt',
        effect: 'Tạo một lớp màng làm dịu phủ lên niêm mạc họng bị kích ứng.',
      },
    ],
    range: {
      native: 'Châu Âu và Tây Á. Đã được du nhập khắp thế giới.',
      habitat: 'Đồng cỏ, bãi cỏ, mép lối đi và ven đường.',
      harvest: 'Lá từ mùa xuân đến mùa thu, tốt nhất là trước khi ra hoa.',
    },
    identification: [
      'Lá dài, hẹp, mọc thành hình hoa thị, có ba đến năm gân song song nổi rõ',
      'Cuống không lá, có rãnh, đầu cuống mang một cụm hoa ngắn màu sẫm',
      'Khi nở hoa có một vòng nhị màu nhạt bao quanh cụm hoa',
    ],
    lookalikes: [
      {
        name: 'Mã đề',
        tell: 'Lá rộng hình bầu dục và bông hoa dài như đuôi chuột. Được dùng theo cùng cách.',
      },
    ],
    safety: {
      avoidIf: [],
      interactions: ['Chất nhầy có thể làm chậm hấp thu các thuốc uống cùng lúc'],
    },
    buy: ['lá khô', 'siro ho', 'hạt giống'],
  },
  'pot-marigold': {
    commonNames: ['Cúc kim tiền', 'Cúc xu xi', 'Pot marigold'],
    summary:
      'Loài hoa vườn màu cam sống một năm, từ nhiều thế kỷ được trồng làm thảo dược cho da và làm thứ thay thế rẻ tiền cho nghệ tây. Không phải là cây cúc vạn thọ (vạn thọ Pháp hay vạn thọ châu Phi).',
    partsUsed: ['Bông hoa', 'Cánh hoa'],
    medicinalUses: [
      {
        use: 'Thuốc mỡ bôi vết thương nhẹ, vết trầy xước và vùng da bị viêm',
        preparation: 'Thuốc mỡ, kem hoặc dầu ngâm',
      },
      {
        use: 'Kem bôi để giảm phản ứng da trong quá trình xạ trị',
        preparation: 'Thuốc mỡ bôi từ buổi xạ trị đầu tiên',
      },
      {
        use: 'Trà hoặc nước súc họng cho miệng, họng hoặc niêm mạc dạ dày bị đau rát',
        preparation: 'Trà, cũng dùng để nguội làm nước súc miệng',
      },
    ],
    food: {
      parts: 'Cánh hoa',
      notes: 'Cánh hoa tạo màu cho cơm, bơ và súp, và làm món salad thêm tươi sắc.',
    },
    compounds: [
      {
        name: 'Faradiol',
        group: 'Ancol triterpen',
        foundIn: 'Hoa, ở dạng liên kết với axit béo',
        effect:
          'Hợp chất chống viêm chính. Trong các thử nghiệm trên chứng sưng da, tác dụng gần bằng indomethacin.',
      },
      {
        name: 'Lutein',
        group: 'Carotenoid',
        foundIn: 'Cánh hoa',
        effect: 'Sắc tố màu vàng cam và là chất chống oxy hóa.',
      },
      {
        name: 'Isorhamnetin',
        group: 'Flavonoid',
        foundIn: 'Hoa, ở dạng glycosid',
        effect: 'Chống oxy hóa. Được cho là hỗ trợ làm lành vết thương.',
      },
      {
        name: 'Axit oleanolic',
        group: 'Triterpen',
        foundIn: 'Hoa, ở dạng saponin',
        effect: 'Kháng vi sinh vật ở mức nhẹ.',
      },
    ],
    range: {
      native: 'Có lẽ là Nam Âu. Chỉ được biết đến trong vườn và ở dạng mọc thóat ra gần vườn.',
      habitat: 'Vườn. Mọc thóat ra bãi đất hoang và ven đường ở vùng khí hậu ôn hòa.',
      harvest: 'Bông hoa đã nở, suốt mùa hè. Hái thường xuyên giúp cây tiếp tục ra hoa.',
    },
    identification: [
      'Bông hoa dạng cúc màu cam hoặc vàng, đường kính 4 đến 7 cm',
      'Lá màu lục nhạt, hơi dính, hình thìa',
      'Hạt cong, giống móng vuốt',
    ],
    lookalikes: [
      {
        name: 'Cúc vạn thọ (Pháp và châu Phi)',
        tell: 'Lá xẻ nhỏ, mùi hắc nồng. Không dùng thay thế được.',
      },
    ],
    safety: {
      avoidIf: ['Dị ứng với họ Cúc', 'Thai kỳ, khi dùng đường uống'],
      interactions: [],
    },
    buy: ['hoa khô', 'thuốc mỡ', 'dầu ngâm', 'hạt giống'],
  },
  peppermint: {
    commonNames: ['Bạc hà Âu', 'Bạc hà cay', 'Peppermint'],
    summary:
      'Giống lai tự nhiên giữa bạc hà nước và bạc hà lục, được ghi nhận lần đầu ở Anh năm 1696. Tinh dầu của nó là một trong những liệu pháp thảo dược được kiểm chứng kỹ nhất cho hội chứng ruột kích thích.',
    partsUsed: ['Lá', 'Tinh dầu chưng cất'],
    medicinalUses: [
      {
        use: 'Viên nang tinh dầu có bao cho hội chứng ruột kích thích',
        preparation: 'Viên nang bao tan trong ruột, mở ra ở ruột chứ không phải ở dạ dày',
      },
      {
        use: 'Trà lá cho chứng khó tiêu, đầy hơi và buồn nôn',
        preparation: 'Trà sau bữa ăn',
      },
      {
        use: 'Tinh dầu pha loãng bôi lên thái dương cho đau đầu do căng thẳng',
        preparation: 'Tinh dầu 10% trong cồn hoặc dầu nền',
      },
      {
        use: 'Xông hơi khi nghẹt mũi',
        preparation: 'Vài giọt tinh dầu, hoặc một nắm lá, cho vào nước nóng',
      },
    ],
    food: {
      parts: 'Lá',
      notes: 'Dùng tươi hoặc khô cho trà, nước sốt, kẹo và sô-cô-la.',
    },
    compounds: [
      {
        name: 'Menthol',
        group: 'Ancol monoterpen',
        foundIn: 'Tinh dầu',
        effect:
          'Làm giãn cơ ruột bằng cách chẹn kênh canxi. Kích hoạt các thụ thể cảm nhận lạnh, tạo cảm giác mát và làm dịu cơn đau.',
      },
      {
        name: 'Menthon',
        group: 'Xeton monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Góp thêm vào mùi hương và tác dụng chống co thắt.',
      },
      {
        name: 'Axit rosmarinic',
        group: 'Axit phenolic',
        foundIn: 'Lá',
        effect: 'Chống oxy hóa và chống viêm. Vẫn còn trong nước trà.',
      },
    ],
    range: {
      native: 'Giống lai hình thành ở châu Âu. Được trồng khắp thế giới.',
      habitat: 'Vườn và trang trại. Mọc thóat ra đất ẩm, mương rãnh và ven suối.',
      harvest: 'Lá ngay trước khi ra hoa, vào mùa hè.',
    },
    identification: [
      'Thân vuông, thường phớt tím',
      'Lá có cuống, mép răng cưa, màu lục sẫm, mùi bạc hà cay nồng',
      'Hoa màu hồng tím nhạt, xếp thành bông dày ở đầu thân',
    ],
    lookalikes: [
      {
        name: 'Bạc hà lục',
        tell: 'Lá không cuống và mùi ngọt hơn, không có vị the mát.',
      },
      {
        name: 'Pennyroyal',
        tell: 'Lá nhỏ, hoa xếp thành từng vòng riêng rẽ dọc theo thân. Tinh dầu của nó gây hại cho gan.',
      },
    ],
    safety: {
      avoidIf: [
        'Trào ngược axit dạ dày: nó làm giãn van ở phía trên dạ dày',
        'Tinh dầu bôi lên hoặc gần mặt trẻ sơ sinh và trẻ nhỏ',
      ],
      interactions: [
        'Tinh dầu có thể làm tăng nồng độ trong máu của ciclosporin và một số thuốc khác',
      ],
    },
    buy: ['lá khô', 'viên nang tinh dầu bao tan trong ruột', 'tinh dầu', 'cây giống'],
  },
  valerian: {
    commonNames: ['Nữ lang', 'Valerian'],
    summary:
      'Cây sống lâu năm, thân cao, hoa hồng, mọc ở đất ẩm. Rễ khô có mùi như tất cũ và đã là vị thuốc ngủ từ thời Hy Lạp cổ đại.',
    partsUsed: ['Rễ'],
    medicinalUses: [
      {
        use: 'Cao chiết rễ giúp dễ đi vào giấc ngủ hơn',
        preparation:
          'Viên nén cao chiết hoặc cồn thuốc, dùng một giờ trước khi ngủ, trong ít nhất hai tuần',
      },
      {
        use: 'Cho chứng căng thẳng thần kinh và bồn chồn',
        preparation: 'Cồn thuốc hoặc trà, liều nhỏ dùng ban ngày',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Axit valerenic',
        group: 'Sesquiterpenoid',
        foundIn: 'Rễ',
        effect:
          'Tác động lên thụ thể GABA-A, hệ thống làm dịu mà thuốc ngủ nhắm tới, nhưng ở một vị trí khác.',
      },
      {
        name: 'Axit isovaleric',
        group: 'Axit béo chuỗi ngắn',
        foundIn: 'Rễ khô',
        effect: 'Hình thành khi rễ khô đi. Là nguồn gốc của mùi.',
      },
      {
        name: 'Valtrat',
        group: 'Iridoid',
        foundIn: 'Rễ tươi',
        effect:
          'An thần trong các nghiên cứu trên động vật, nhưng kém bền và hầu như không có trong trà và cồn thuốc.',
      },
    ],
    range: {
      native: 'Châu Âu và Tây Á. Đã mọc hoang hóa ở vùng đông bắc Bắc Mỹ.',
      habitat: 'Đồng cỏ ẩm, bờ sông, mương rãnh và rừng ẩm ướt. Cũng mọc trên trảng cỏ khô đất đá phấn.',
      harvest: 'Rễ của cây hai năm tuổi, vào mùa thu.',
    },
    identification: [
      'Thân rỗng, có rãnh, cao đến 1,5 m',
      'Lá mọc đối, xẻ thành từng đôi lá chét có răng cưa',
      'Cụm hoa hình vòm gồm nhiều hoa nhỏ màu hồng nhạt, mùi thơm ngọt',
    ],
    lookalikes: [
      {
        name: 'Hemlock water-dropwort',
        tell: 'Lá giống cần tây, mọc đơn lẻ dọc theo thân, và cụm hoa trắng hình tán như chiếc ô. Mọc ở cùng những nơi ẩm ướt.',
      },
      {
        name: 'Nữ lang đỏ',
        tell: 'Lá nguyên không xẻ, dày mọng. Không dùng làm thuốc.',
      },
    ],
    safety: {
      avoidIf: [
        'Trước khi lái xe hoặc vận hành máy móc',
        'Thai kỳ và cho con bú',
        'Trẻ em dưới 12 tuổi',
      ],
      interactions: ['Làm tăng tác dụng của rượu, thuốc ngủ, benzodiazepin và các thuốc an thần khác'],
    },
    buy: ['rễ khô', 'cồn thuốc', 'viên uống', 'hạt giống'],
  },
  'wild-garlic': {
    commonNames: ['Tỏi gấu', 'Tỏi hoang', 'Wild garlic'],
    summary:
      'Loài cây rừng mùa xuân, phủ kín những nơi râm ẩm và tỏa mùi tỏi trong không khí. Được người đi hái rau dại ưa chuộng, và mỗi năm đều là nguyên nhân của những vụ nhầm lẫn chết người với các loài giống nó.',
    partsUsed: ['Lá', 'Hoa', 'Củ'],
    medicinalUses: [
      {
        use: 'Ăn thường xuyên cho huyết áp và cholesterol, theo suy luận tương tự từ tỏi',
        preparation: 'Lá tươi dùng làm thức ăn',
      },
      {
        use: 'Món bổ mùa xuân truyền thống cho tiêu hóa trì trệ',
        preparation: 'Lá tươi dùng làm thức ăn',
      },
    ],
    food: {
      parts: 'Lá, nụ hoa, hoa và củ',
      notes:
        'Lá làm sốt pesto, súp và bơ. Nụ ngâm chua như nụ bạch hoa. Hoa rắc lên salad. Hương vị nhạt dần khi nấu lâu.',
    },
    compounds: [
      {
        name: 'Alliin',
        group: 'Axit amin chứa lưu huỳnh',
        foundIn: 'Lá và củ còn nguyên vẹn',
        effect: 'Dạng dự trữ không mùi, từ đó allicin được tạo ra.',
      },
      {
        name: 'Allicin',
        group: 'Thiosulfinat',
        foundIn: 'Lá vò nát',
        effect:
          'Hình thành trong vòng vài giây sau khi vò nát. Kháng khuẩn, và là nguồn gốc của mùi tỏi. Phân hủy nhanh khi gặp nhiệt.',
      },
      {
        name: 'Kaempferol',
        group: 'Flavonoid',
        foundIn: 'Lá, ở dạng glycosid',
        effect: 'Chống oxy hóa. Làm chậm sự kết tập tiểu cầu trong thử nghiệm phòng thí nghiệm.',
      },
    ],
    range: {
      native: 'Châu Âu và Tây Á.',
      habitat:
        'Rừng lá rộng ẩm, râm mát, bờ suối và các bờ rào lâu năm. Thường phủ kín mặt đất.',
      harvest: 'Lá vào đầu xuân, trước khi ra hoa. Hoa vào cuối xuân.',
    },
    identification: [
      'Mỗi lá mọc lên từ mặt đất trên một cuống riêng, mặt dưới mềm và không bóng',
      'Mùi tỏi nồng khi vò nát lá. Không còn đáng tin một khi tay bạn đã ám mùi.',
      'Cụm hoa hình cầu thưa gồm các hoa trắng hình sao sáu cánh, trên cuống ba cạnh',
    ],
    lookalikes: [
      {
        name: 'Linh lan',
        tell: 'Hai hoặc ba lá cuốn vào nhau trên một thân. Không có mùi tỏi. Hoa hình chuông.',
      },
      {
        name: 'Tỏi độc',
        tell: 'Lá bóng, không cuống, mọc lên cùng nhau quanh một quả nang vào mùa xuân. Không mùi.',
      },
      {
        name: 'Lords-and-ladies',
        tell: 'Lá hình mũi tên, gân hình mạng lưới, thường mọc lẫn trong đám tỏi gấu.',
      },
    ],
    safety: {
      avoidIf: [
        'Bất kỳ chiếc lá nào bạn chưa kiểm tra từng lá một: mùa xuân nào cũng xảy ra ngộ độc do các loài giống nó',
      ],
      interactions: ['Lượng lớn có thể làm tăng tác dụng của thuốc chống đông máu'],
    },
    buy: ['lá tươi', 'sốt pesto', 'củ giống', 'hạt giống'],
  },
  'purple-coneflower': {
    commonNames: ['Cúc tím', 'Echinacea', 'Purple coneflower'],
    summary:
      'Loài hoa thảo nguyên từ Bắc Mỹ, được tiếp nhận từ y học của các dân tộc bản địa vùng Đại Bình nguyên và nay là một trong những thảo dược bán chạy nhất cho cảm lạnh. Kết quả thử nghiệm không thống nhất.',
    partsUsed: ['Ngọn mang hoa', 'Rễ'],
    medicinalUses: [
      {
        use: 'Dùng ngay khi có dấu hiệu đầu tiên của cảm lạnh để rút ngắn hoặc làm nhẹ bệnh',
        preparation: 'Cồn thuốc từ cây tươi hoặc nước ép, dùng tối đa mười ngày',
      },
      {
        use: 'Bôi lên vết thương chậm lành',
        preparation: 'Cồn thuốc pha loãng hoặc thuốc mỡ',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Axit chicoric',
        group: 'Axit phenolic',
        foundIn: 'Ngọn mang hoa và rễ',
        effect:
          'Kích thích tế bào miễn dịch bắt và nuốt các hạt trong thử nghiệm phòng thí nghiệm. Bị phân hủy trong các sản phẩm bào chế kém.',
      },
      {
        name: 'Alkamid',
        group: 'Amid của axit béo',
        foundIn: 'Rễ',
        effect:
          'Gây cảm giác tê râm ran ở lưỡi của một loại cồn thuốc tốt. Gắn vào thụ thể CB2 trên tế bào miễn dịch.',
      },
      {
        name: 'Arabinogalactan',
        group: 'Polysaccharid',
        foundIn: 'Ngọn mang hoa',
        effect: 'Hoạt hóa đại thực bào trong thử nghiệm phòng thí nghiệm.',
      },
    ],
    range: {
      native: 'Miền Đông và miền Trung Hoa Kỳ. Được trồng trong vườn khắp thế giới.',
      habitat: 'Thảo nguyên và rừng thưa ở vùng nguyên sản. Ở nơi khác là cây trồng trong vườn.',
      harvest: 'Ngọn mang hoa vào mùa hè. Rễ của cây ba đến bốn năm tuổi, vào mùa thu.',
    },
    identification: [
      'Bông hoa lớn với các cánh màu hồng tím rủ xuống',
      'Phần nón ở giữa có gai, màu nâu cam',
      'Lá hình mác, ráp, có lông, trên thân to khỏe',
    ],
    lookalikes: [
      {
        name: 'Cúc tím nhạt',
        tell: 'Lá hẹp hơn, cánh hoa nhạt màu và mảnh hơn. Cũng được dùng làm thuốc.',
      },
    ],
    safety: {
      avoidIf: [
        'Dị ứng với họ Cúc',
        'Bệnh tự miễn hoặc đang điều trị bằng thuốc ức chế miễn dịch',
      ],
      interactions: ['Có thể làm giảm tác dụng của thuốc ức chế miễn dịch'],
      note: 'Cúc tím mọc hoang đang bị khai thác quá mức ở Bắc Mỹ. Hãy mua loại được trồng.',
    },
    buy: ['cồn thuốc', 'rễ khô', 'viên uống', 'hạt giống', 'cây giống'],
  },
};
