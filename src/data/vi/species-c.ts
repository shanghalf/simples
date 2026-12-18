import type { SpeciesText } from '../types.ts';

export const viC: Record<string, SpeciesText> = {
  'gotu-kola': {
    commonNames: ['Rau má', 'Tích tuyết thảo', 'Gotu kola'],
    summary:
      'Loài cỏ bò lan ở chỗ đất ẩm, lá tròn như đồng xu, được xay làm nước giải khát mát khắp Đông Nam Á. Chiết xuất rau má thuộc nhóm thuốc từ cây cỏ được nghiên cứu khá kỹ về tác dụng làm lành da và hỗ trợ tĩnh mạch chân.',
    partsUsed: ['Lá', 'Toàn cây'],
    medicinalUses: [
      {
        use: 'Bôi chiết xuất lên vết thương, vết bỏng và sẹo để mau lành',
        preparation: 'Kem hoặc gel chứa chiết xuất chuẩn hóa',
      },
      {
        use: 'Uống chiết xuất khi chân nặng, sưng phù do suy tĩnh mạch',
        preparation: 'Viên nén chiết xuất triterpen chuẩn hóa',
      },
      {
        use: 'Dùng để hỗ trợ trí nhớ và sự minh mẫn',
        preparation: 'Nước ép tươi, trà hoặc viên nang',
      },
      {
        use: 'Dùng để giảm lo âu',
        preparation: 'Viên nang hoặc trà',
      },
    ],
    food: {
      parts: 'Lá và cuống lá',
      notes:
        'Xay với nước và đường làm nước rau má, ăn sống trong các món gỏi, hoặc nấu canh với tôm. Rửa thật kỹ: rau mọc ở chỗ đất ẩm, thường bẩn.',
    },
    compounds: [
      {
        name: 'Asiaticoside',
        group: 'Saponin triterpen',
        foundIn: 'Lá',
        effect: 'Kích thích tạo collagen ở vùng da đang lành.',
      },
      {
        name: 'Madecassoside',
        group: 'Saponin triterpen',
        foundIn: 'Lá',
        effect: 'Chống viêm. Thành phần quen thuộc trong kem trị sẹo và kem “cica”.',
      },
      {
        name: 'Axit asiatic',
        group: 'Triterpen',
        foundIn: 'Lá',
        effect:
          'Được tạo ra từ asiaticoside trong cơ thể. Bảo vệ tế bào thần kinh trong nghiên cứu trên động vật.',
      },
    ],
    range: {
      native: 'Vùng nhiệt đới và cận nhiệt đới của châu Á, châu Phi, Úc và các đảo Thái Bình Dương.',
      habitat: 'Đất ẩm: bờ ruộng, mương rãnh, bãi cỏ, mép ao và cả chậu trồng trong vườn.',
      harvest: 'Hái lá quanh năm ở vùng nhiệt đới, vào các tháng ấm ở những nơi khác.',
    },
    identification: [
      'Lá tròn đến hình thận, mép khía tai bèo, có khe lõm sâu ở chỗ cuống đính vào',
      'Thân bò, đốt nào cũng mọc rễ',
      'Hoa nhỏ xíu màu hồng nhạt, nằm khuất sát mặt đất',
    ],
    lookalikes: [
      {
        name: 'Cỏ đồng tiền (rau má dù)',
        tell: 'Cuống đính vào chính giữa phiến lá tròn vành vạnh, như cái dù, không có khe lõm.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ, khi dùng liều chữa bệnh', 'Bệnh gan'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc an thần',
        'Có thể làm tăng tác dụng của thuốc trị tiểu đường',
      ],
      note: 'Đã có một số ca tổn thương gan được ghi nhận khi dùng chiết xuất đậm đặc kéo dài.',
    },
    buy: ['khô', 'viên nang', 'kem chiết xuất', 'hạt giống'],
  },
  'fish-mint': {
    commonNames: ['Diếp cá', 'Dấp cá', 'Fish mint'],
    summary:
      'Loài cỏ lá hình tim mọc ở chỗ ẩm, râm mát, vò lá có mùi tanh như cá sống. Ở Việt Nam được ăn sống kèm các món nướng, và khắp Đông Á dùng chữa nhiễm trùng đường hô hấp và đường tiết niệu.',
    partsUsed: ['Lá', 'Toàn cây', 'Thân rễ'],
    medicinalUses: [
      {
        use: 'Dùng khi ho, nhiễm trùng đường hô hấp và đau họng',
        preparation: 'Nước ép lá tươi hoặc nước sắc',
      },
      {
        use: 'Uống cho lợi tiểu, làm sạch đường tiết niệu',
        preparation: 'Trà từ cây khô',
      },
      {
        use: 'Ăn sống khi bị táo bón và trĩ',
        preparation: 'Lá tươi, ăn hoặc ép lấy nước',
      },
      {
        use: 'Giã lá đắp lên mụn nhọt và vết côn trùng cắn',
        preparation: 'Lá tươi giã nát để đắp',
      },
    ],
    food: {
      parts: 'Lá; ở tây nam Trung Quốc còn ăn cả thân rễ',
      notes:
        'Ăn sống trong đĩa rau thơm kèm thịt nướng, chả giò và cá. Mùi tanh nhạt đi khi nấu chín hoặc phơi khô.',
    },
    compounds: [
      {
        name: 'Houttuynin',
        group: 'Aldehyd',
        foundIn: 'Lá tươi',
        effect: 'Tạo ra mùi tanh. Kháng khuẩn trong phòng thí nghiệm, và kém bền khi lá đã phơi khô.',
      },
      {
        name: '2-Undecanone',
        group: 'Xeton',
        foundIn: 'Tinh dầu',
        effect:
          'Thành phần chính của tinh dầu sau khi phơi khô. Chống viêm trong nghiên cứu trên động vật.',
      },
      {
        name: 'Quercitrin',
        group: 'Flavonoid',
        foundIn: 'Lá',
        effect: 'Được cho là tạo ra tác dụng lợi tiểu.',
      },
    ],
    range: {
      native:
        'Đông Á và Đông Nam Á, từ dãy Himalaya đến Nhật Bản và đảo Java. Ở châu Âu và Bắc Mỹ, cây lan ra khỏi vườn và trở thành loài xâm lấn.',
      habitat: 'Đất ẩm, râm mát: bờ suối, mương rãnh, góc vườn ẩm thấp.',
      harvest: 'Hái lá quanh năm ở vùng nhiệt đới, từ cuối xuân đến mùa thu ở những nơi khác.',
    },
    identification: [
      'Lá hình tim, cuống đỏ nhạt, mọc so le dọc thân',
      'Vò ra có mùi tanh nồng như cá sống',
      'Bông hoa vàng hình trụ mọc trên bốn lá bắc trắng trông như cánh hoa',
    ],
    lookalikes: [
      {
        name: 'Lá lốt',
        tell: 'Lá bóng, gân hằn sâu, mùi thơm cay nồng chứ không tanh. Đây là thứ lá dùng cuốn bò nướng.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ, khi dùng liều chữa bệnh'],
      interactions: [],
      note: 'Thuốc tiêm bào chế từ cây này từng gây phản ứng dị ứng nặng ở Trung Quốc và đã bị rút khỏi thị trường. Dùng theo đường ăn uống thì chưa thấy nguy cơ tương tự.',
    },
    buy: ['khô', 'viên nang', 'cây giống'],
  },
  perilla: {
    commonNames: ['Tía tô', 'Tử tô', 'Perilla'],
    summary:
      'Cây một năm thuộc họ Bạc hà, lá mép quăn, giống trồng ở Việt Nam có mặt dưới lá màu tím. Trước hết là rau thơm trong bếp, và là bài thuốc quen thuộc trong nhà khi mới chớm cảm: cho vào cháo nóng ăn cho ra mồ hôi.',
    partsUsed: ['Lá', 'Thân', 'Hạt'],
    medicinalUses: [
      {
        use: 'Ăn lá với cháo nóng hoặc uống trà khi mới chớm cảm',
        preparation: 'Lá tươi cho vào cháo, hoặc hãm trà',
      },
      {
        use: 'Chiết xuất lá cho viêm mũi dị ứng theo mùa',
        preparation: 'Chiết xuất chuẩn hóa theo hàm lượng axit rosmarinic',
      },
      {
        use: 'Ăn kèm hải sản cho dễ chịu bụng, và dùng khi buồn nôn',
        preparation: 'Lá tươi hoặc trà',
      },
    ],
    food: {
      parts: 'Lá, bông hoa và hạt',
      notes:
        'Ăn sống với thịt nướng và các món bún, nấu với ốc và cà tím, hoặc muối chua. Hạt ép lấy dầu ăn giàu omega-3.',
    },
    compounds: [
      {
        name: 'Perillaldehyde',
        group: 'Monoterpen',
        foundIn: 'Tinh dầu lá',
        effect: 'Tạo mùi thơm. Kháng vi sinh vật, và có tác dụng an thần trong nghiên cứu trên động vật.',
      },
      {
        name: 'Axit rosmarinic',
        group: 'Axit phenolic',
        foundIn: 'Lá',
        effect: 'Làm dịu phản ứng viêm dị ứng. Là cơ sở của các thử nghiệm về viêm mũi dị ứng.',
      },
      {
        name: 'Luteolin',
        group: 'Flavonoid',
        foundIn: 'Lá và hạt',
        effect: 'Chống viêm và chống dị ứng trong nghiên cứu phòng thí nghiệm.',
      },
      {
        name: 'Perilla ketone',
        group: 'Xeton furan',
        foundIn: 'Một số dòng mọc hoang, nhiều nhất khi ra hoa',
        effect:
          'Gây tổn thương phổi ở bò và ngựa ăn phải khi chăn thả. Các giống trồng làm rau chứa rất ít.',
      },
    ],
    range: {
      native: 'Từ dãy Himalaya đến Đông Á và Đông Nam Á. Đã mọc hoang hóa ở miền đông Hoa Kỳ.',
      habitat: 'Vườn và chậu. Tự gieo hạt mọc dọc lối đi, bờ ruộng và bãi đất hoang.',
      harvest: 'Hái lá suốt mùa ấm, trước khi cây kết hạt.',
    },
    identification: [
      'Lá rộng, mép răng cưa, mặt nhăn, mọc đối từng đôi trên thân vuông',
      'Lá mặt trên xanh, mặt dưới tím, hoặc tím cả hai mặt',
      'Mùi thơm ấm, lai giữa bạc hà, thì là Ai Cập và quế',
    ],
    lookalikes: [
      {
        name: 'Tía tô cảnh',
        tell: 'Cây cảnh có lá vằn màu sặc sỡ, không có mùi tía tô. Không dùng để ăn.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ, khi dùng liều chữa bệnh'],
      interactions: ['Dầu hạt dùng lượng lớn có thể làm tăng tác dụng của thuốc chống đông máu'],
    },
    buy: ['lá khô', 'viên nang dầu hạt', 'hạt giống'],
  },
  lemongrass: {
    commonNames: ['Sả', 'Sả chanh', 'Lemongrass'],
    summary:
      'Loài cỏ nhiệt đới mọc thành bụi, phần gốc thơm mùi chanh. Là gia vị không thể thiếu của bếp Đông Nam Á, và là thứ lá chính trong nồi nước xông giải cảm của các gia đình Việt.',
    partsUsed: ['Củ sả (gốc thân)', 'Lá'],
    medicinalUses: [
      {
        use: 'Xông hơi, trùm chăn cho ra mồ hôi khi mới bị cảm lạnh hoặc cúm',
        preparation: 'Lá nấu cùng các loại lá thơm khác làm nồi nước xông',
      },
      {
        use: 'Trà cho chứng đầy hơi, đau quặn bụng và nặng bụng',
        preparation: 'Trà từ củ sả đập dập, thường thêm gừng',
      },
      {
        use: 'Ngửi mùi thơm hoặc uống trà để bớt căng thẳng',
        preparation: 'Trà, hoặc khuếch tán tinh dầu',
      },
      {
        use: 'Bôi tinh dầu pha loãng lên vùng da nhiễm nấm',
        preparation: 'Tinh dầu pha loãng trong dầu nền',
      },
    ],
    food: {
      parts: 'Phần gốc thân màu nhạt',
      notes:
        'Đập dập để nguyên cây cho vào nước dùng, hoặc thái thật mịn cho vào đồ ướp, cà ri và gỏi. Lá xanh quá dai, không ăn được nhưng nấu trà rất ngon.',
    },
    compounds: [
      {
        name: 'Citral',
        group: 'Aldehyd monoterpen',
        foundIn: 'Tinh dầu, chiếm khoảng ba phần tư',
        effect: 'Tạo mùi chanh. Kháng nấm và kháng khuẩn trong phòng thí nghiệm.',
      },
      {
        name: 'Myrcene',
        group: 'Monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Giảm đau và an thần trong nghiên cứu trên động vật.',
      },
      {
        name: 'Geraniol',
        group: 'Ancol monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Có mùi hoa hồng. Xua côn trùng.',
      },
    ],
    range: {
      native: 'Vùng hải đảo Đông Nam Á. Được trồng khắp vùng nhiệt đới.',
      habitat: 'Vườn, bờ ruộng và chậu, nơi nắng đầy đủ. Hiếm khi gặp mọc hoang thật sự.',
      harvest: 'Thu hoạch thân quanh năm ở vùng nhiệt đới. Cắt sát gốc khi thân to bằng ngón tay.',
    },
    identification: [
      'Bụi dày, lá dài uốn cong, mép ráp, màu xanh lục phớt lam, cao đến 1,5 m',
      'Gốc phình, màu nhạt, nhiều lớp bẹ ôm nhau như cây tỏi tây nhỏ',
      'Vò lá có mùi chanh thanh',
    ],
    lookalikes: [
      {
        name: 'Sả Sri Lanka',
        tell: 'Gốc thân đỏ nhạt, mùi gắt hơn, giống mùi xà phòng. Trồng để lấy tinh dầu đuổi côn trùng chứ không để nấu ăn.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ, khi dùng liều chữa bệnh'],
      interactions: [],
      note: 'Tinh dầu nguyên chất chưa pha loãng gây kích ứng da. Mép lá có thể cứa đứt tay.',
    },
    buy: ['lá khô', 'tinh dầu', 'cây giống'],
  },
  'stinking-passionflower': {
    commonNames: ['Lạc tiên', 'Chùm bao', 'Nhãn lồng', 'Stinking passionflower'],
    summary:
      'Loài dây leo có lông, bò trùm lên hàng rào và bãi đất hoang, quả nhỏ nằm trong một lớp lưới xanh như ren. Ở Việt Nam, đây là cây đầu tiên người ta nghĩ đến khi mất ngủ, và được ghi trong Dược điển Việt Nam với công dụng này.',
    partsUsed: ['Dây lá', 'Quả chín'],
    medicinalUses: [
      {
        use: 'Uống buổi tối khi khó vào giấc, ngủ chập chờn, hay mộng mị',
        preparation: 'Nước sắc dây lá khô, hoặc siro, thường phối hợp với tâm sen và lá vông',
      },
      {
        use: 'Dùng khi căng thẳng thần kinh và hồi hộp, đánh trống ngực',
        preparation: 'Trà từ dây lá khô',
      },
    ],
    food: {
      parts: 'Quả chín hẳn màu vàng cam, và ngọn non nấu chín',
      notes:
        'Quả chín có vị ngọt, trẻ con hay hái ăn ngay trên dây. Ngọn non luộc làm rau. Tuyệt đối không ăn quả xanh hay lá sống.',
    },
    compounds: [
      {
        name: 'Vitexin',
        group: 'Flavonoid',
        foundIn: 'Lá và thân',
        effect:
          'An thần trong nghiên cứu trên động vật. Được cho là tác động lên cùng loại thụ thể với các thuốc an thần.',
      },
      {
        name: 'Isovitexin',
        group: 'Flavonoid',
        foundIn: 'Lá và thân',
        effect: 'Chất gần gũi với vitexin, có tác dụng an thần tương tự trên động vật.',
      },
      {
        name: 'Glycosid sinh xyanua',
        group: 'Glycosid',
        foundIn: 'Quả xanh và lá sống',
        effect: 'Giải phóng xyanua khi nhai. Bị phân hủy khi quả chín, khi phơi khô và khi đun sôi.',
      },
    ],
    range: {
      native:
        'Châu Mỹ nhiệt đới. Nay là cỏ dại phổ biến khắp vùng nhiệt đới châu Á, châu Phi, miền bắc nước Úc và các đảo Thái Bình Dương.',
      habitat: 'Hàng rào, bờ bụi, ven đường, bờ ruộng và bãi đất hoang, nơi có nắng.',
      harvest:
        'Cắt dây lá quanh năm ở vùng nhiệt đới, tốt nhất lúc cây đang ra hoa. Hái quả khi chuyển màu vàng cam.',
    },
    identification: [
      'Lá chia ba thùy, phủ lông mềm, vò ra có mùi hôi hắc',
      'Hoa giống hoa chanh dây, màu trắng đến tím nhạt, rộng 3 đến 5 cm',
      'Quả to cỡ viên bi, bọc trong một lớp lưới lá bắc màu xanh, dính, xẻ như lông chim',
    ],
    lookalikes: [
      {
        name: 'Các loài lạc tiên dại khác',
        tell: 'Chỉ riêng loài này có quả bọc trong lớp lưới xẻ lông chim. Một số loài khác có quả vẫn độc kể cả khi chín.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ và thời gian cho con bú', 'Trước khi lái xe hoặc vận hành máy móc'],
      interactions: ['Làm tăng tác dụng của thuốc ngủ, thuốc an thần và rượu bia'],
      note: 'Chỉ dùng lá đã phơi khô hoặc đun sôi và quả đã chín hẳn.',
    },
    buy: ['khô', 'siro', 'hạt giống'],
  },
  'sacred-lotus': {
    commonNames: ['Sen', 'Sacred lotus'],
    summary:
      'Loài hoa màu hồng của ao đầm châu Á, bộ phận nào cũng dùng được. Hạt và củ sen là thực phẩm, lá để gói cơm, gói xôi, còn cái tâm xanh đắng nằm trong mỗi hạt là thứ trà quen thuộc uống buổi tối cho dễ ngủ.',
    partsUsed: ['Tâm sen', 'Hạt sen', 'Lá sen', 'Củ sen (thân rễ)', 'Nhị sen'],
    medicinalUses: [
      {
        use: 'Trà tâm sen cho chứng bồn chồn, khó ngủ',
        preparation: 'Một nhúm tâm sen khô hãm như trà',
      },
      {
        use: 'Hạt sen cho người đi ngoài phân lỏng kéo dài và ăn kém',
        preparation: 'Hạt nấu cháo hoặc nấu chè',
      },
      {
        use: 'Trà lá sen dùng cho cân nặng và mỡ máu',
        preparation: 'Trà lá khô hoặc chiết xuất',
      },
    ],
    food: {
      parts: 'Hạt, củ sen, ngó sen, và nhị sen dùng để ướp trà',
      notes:
        'Hạt dùng nấu chè và làm nhân bánh dịp lễ tết, củ sen thái lát để xào và nấu canh, ngó sen muối chua để trộn gỏi. Bỏ tâm sen xanh đi nếu không muốn bị đắng.',
    },
    compounds: [
      {
        name: 'Neferine',
        group: 'Alkaloid',
        foundIn: 'Tâm sen',
        effect: 'An thần và hạ huyết áp trong nghiên cứu trên động vật.',
      },
      {
        name: 'Liensinine',
        group: 'Alkaloid',
        foundIn: 'Tâm sen',
        effect: 'Làm giãn mạch máu và ổn định nhịp tim trong nghiên cứu phòng thí nghiệm.',
      },
      {
        name: 'Nuciferine',
        group: 'Alkaloid',
        foundIn: 'Lá',
        effect:
          'Tác động lên thụ thể dopamin và serotonin. Giảm tích tụ mỡ trong nghiên cứu trên động vật.',
      },
    ],
    range: {
      native: 'Vùng ấm của châu Á, từ Iran đến Nhật Bản, và miền bắc nước Úc.',
      habitat: 'Nước lặng, nông, đáy bùn: ao, hồ, ruộng ngập nước.',
      harvest: 'Hoa và lá vào mùa hè, hạt từ cuối hè, củ vào mùa thu và mùa đông.',
    },
    identification: [
      'Lá tròn, không thấm nước, rộng đến 60 cm, vươn cao khỏi mặt nước trên cuống có gai nhỏ',
      'Hoa to màu hồng hoặc trắng, mọc trên cuống cao riêng',
      'Gương sen mặt phẳng, giống bát vòi sen, hạt nằm chìm trong từng lỗ',
    ],
    lookalikes: [
      {
        name: 'Hoa súng',
        tell: 'Lá nổi sát mặt nước và có một đường xẻ vào đến tâm lá. Không có gương sen.',
      },
    ],
    safety: {
      avoidIf: ['Huyết áp thấp, đối với tâm sen', 'Táo bón, đối với hạt sen'],
      interactions: ['Tâm sen có thể làm tăng tác dụng của thuốc an thần và thuốc hạ huyết áp'],
    },
    buy: ['hạt khô', 'trà tâm sen', 'lá khô', 'hạt giống'],
  },
  'sensitive-plant': {
    commonNames: ['Mắc cỡ', 'Xấu hổ', 'Trinh nữ', 'Sensitive plant'],
    summary:
      'Loài cỏ dại bò lan, có gai, lá khép lại khi chạm vào. Gặp ở mọi vệ đường vùng nhiệt đới, và được dùng trong y học dân gian Việt Nam để chữa mất ngủ và đau lưng.',
    partsUsed: ['Cành lá', 'Rễ'],
    medicinalUses: [
      {
        use: 'Uống trước khi ngủ khi mất ngủ, bồn chồn, thần kinh kích động',
        preparation: 'Nước sắc cành lá khô',
      },
      {
        use: 'Rễ dùng cho đau lưng, nhức mỏi khớp',
        preparation: 'Rễ thái lát, sao vàng, rồi sắc uống hoặc ngâm rượu gạo',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Mimosine',
        group: 'Axit amin không tạo protein',
        foundIn: 'Toàn cây, nhiều nhất ở hạt và ngọn non',
        effect: 'Ức chế sự phân chia tế bào. Gây rụng lông và bướu cổ ở gia súc gặm ăn cây này.',
      },
      {
        name: 'Orientin',
        group: 'Flavonoid',
        foundIn: 'Lá',
        effect: 'Chống oxy hóa. An thần trong nghiên cứu trên động vật.',
      },
      {
        name: 'Tanin',
        group: 'Polyphenol',
        foundIn: 'Rễ',
        effect: 'Làm se. Đây là lý do rễ còn được dùng chữa tiêu chảy.',
      },
    ],
    range: {
      native: 'Châu Mỹ nhiệt đới. Nay là cỏ dại khắp vùng nhiệt đới.',
      habitat: 'Ven đường, bãi cỏ, đồng cỏ chăn thả, bãi đất hoang và bờ ruộng, nơi có nắng.',
      harvest: 'Quanh năm. Cắt cành lúc cây đang ra hoa, đào rễ ở những cây già.',
    },
    identification: [
      'Lá kép lông chim, khép lại và rủ xuống chỉ vài giây sau khi bị chạm',
      'Cụm hoa hình cầu màu hồng như quả bông, rộng khoảng 1 cm',
      'Thân đỏ nhạt, có gai, bò lan sát mặt đất',
    ],
    lookalikes: [
      {
        name: 'Trinh nữ móc',
        tell: 'Cây leo bò to hơn nhiều, thân bốn cạnh có gai móc mọc dọc theo cạnh. Lá khép chậm. Độc với gia súc.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ và thời gian cho con bú', 'Bệnh tuyến giáp', 'Dùng kéo dài'],
      interactions: ['Làm tăng tác dụng của thuốc an thần'],
      note: 'Vì có mimosine, chỉ nên dùng từng đợt ngắn và theo liều lượng dân gian vẫn dùng.',
    },
    buy: ['khô', 'viên nang', 'hạt giống'],
  },
  'coral-tree': {
    commonNames: ['Vông nem', 'Cây vông', 'Indian coral tree'],
    summary:
      'Cây thân gỗ có gai ở vùng ven biển, hoa đỏ tươi hình móng vuốt, thường được trồng làm hàng rào sống. Lá dùng gói nem chua và hãm trà uống buổi tối cho dễ ngủ.',
    partsUsed: ['Lá', 'Vỏ thân'],
    medicinalUses: [
      {
        use: 'Trà lá vông cho chứng khó ngủ, bồn chồn',
        preparation: 'Lá khô hãm trà, hoặc lá non nấu canh',
      },
      {
        use: 'Dùng để làm dịu lo âu',
        preparation: 'Trà lá',
      },
      {
        use: 'Vỏ thân dùng cho đau nhức do phong thấp',
        preparation: 'Nước sắc vỏ thân',
      },
    ],
    food: {
      parts: 'Lá non',
      notes:
        'Dùng gói nem chua, và nấu canh ăn như một loại rau có tác dụng an thần nhẹ. Hạt có độc.',
    },
    compounds: [
      {
        name: 'Hypaphorine',
        group: 'Alkaloid indol',
        foundIn: 'Hạt và lá',
        effect: 'Kéo dài giấc ngủ ở chuột.',
      },
      {
        name: 'Erysovine',
        group: 'Alkaloid Erythrina',
        foundIn: 'Lá, vỏ thân và hạt',
        effect: 'Lượng nhỏ có tác dụng an thần. Lượng lớn làm giãn cơ theo kiểu của curare.',
      },
      {
        name: 'Erythraline',
        group: 'Alkaloid Erythrina',
        foundIn: 'Vỏ thân và hạt',
        effect: 'An thần và chống viêm trong nghiên cứu trên động vật.',
      },
    ],
    range: {
      native: 'Vùng ven biển từ Đông Phi và Ấn Độ qua Đông Nam Á đến các đảo Thái Bình Dương.',
      habitat: 'Rừng ven biển, hàng rào làng quê, vườn nhà và ven đường.',
      harvest: 'Hái lá trong mùa sinh trưởng, trước khi cây rụng lá để ra hoa.',
    },
    identification: [
      'Lá kép gồm ba lá chét rộng, hình tam giác, lá chét giữa to nhất',
      'Thân và cành có nhiều gai ngắn màu đen',
      'Hoa đỏ tươi hình móng vuốt, mọc thành chùm dày trên cành trụi lá',
    ],
    lookalikes: [
      {
        name: 'Các loài vông khác',
        tell: 'Nhiều loài vông trồng làm cảnh trông giống nhau nhưng alkaloid mạnh yếu khác nhau. Chỉ dùng những cây mà người địa phương biết chắc là vông nem.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ và thời gian cho con bú', 'Huyết áp thấp', 'Trước khi lái xe'],
      interactions: ['Làm tăng tác dụng của thuốc an thần, thuốc giãn cơ và rượu bia'],
      note: 'Tuyệt đối không ăn hạt.',
    },
    buy: ['lá khô', 'hạt giống'],
  },
  'bitter-melon': {
    commonNames: ['Khổ qua', 'Mướp đắng', 'Bitter melon'],
    summary:
      'Loài bầu bí dây leo có quả sần sùi, đắng gắt, được ăn như rau khắp châu Á. Là cây thực phẩm được dùng rộng rãi nhất để hạ đường huyết, tuy các thử nghiệm trên người cho kết quả không thống nhất.',
    partsUsed: ['Quả xanh', 'Lá'],
    medicinalUses: [
      {
        use: 'Ăn quả hoặc uống nước ép để hạ đường huyết ở người tiểu đường típ 2',
        preparation: 'Nước ép tươi, lát khô hãm trà, hoặc viên nang',
      },
      {
        use: 'Nấu nước lá tắm cho trẻ bị rôm sảy',
        preparation: 'Lá đun với nước tắm',
      },
    ],
    food: {
      parts: 'Quả xanh chưa chín, bỏ hạt và ruột',
      notes:
        'Nhồi thịt nấu canh, xào trứng, hoặc thái lát ăn sống trên đá lạnh với chà bông (ruốc). Bóp muối hoặc chần sơ giúp bớt đắng.',
    },
    compounds: [
      {
        name: 'Charantin',
        group: 'Hỗn hợp glycosid steroid',
        foundIn: 'Quả',
        effect: 'Hạ đường huyết trong nghiên cứu trên động vật.',
      },
      {
        name: 'Momordicin I',
        group: 'Triterpen khung cucurbitan',
        foundIn: 'Lá và quả',
        effect:
          'Một trong các chất tạo vị đắng. Cải thiện khả năng hấp thu glucose trong nghiên cứu phòng thí nghiệm.',
      },
      {
        name: 'Vicine',
        group: 'Glycosid pyrimidin',
        foundIn: 'Hạt',
        effect: 'Có thể gây vỡ hồng cầu ở người thiếu men G6PD.',
      },
    ],
    range: {
      native: 'Vùng nhiệt đới châu Phi và châu Á. Được trồng và mọc hoang hóa khắp vùng nhiệt đới.',
      habitat: 'Giàn và hàng rào trong vườn. Dạng dại quả nhỏ leo trên các bờ bụi.',
      harvest: 'Hái quả khi còn xanh và cứng, suốt mùa ấm.',
    },
    identification: [
      'Dây leo mảnh có tua cuốn, lá xẻ thùy sâu hình bàn tay',
      'Hoa nhỏ màu vàng, năm cánh',
      'Quả hình thoi, sần sùi, khi chín chuyển màu cam rồi nứt ra, để lộ hạt bọc màng đỏ',
    ],
    lookalikes: [
      {
        name: 'Gấc',
        tell: 'Dây leo to hơn hẳn, quả tròn, có gai, to cỡ quả dưa nhỏ.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ', 'Thiếu men G6PD', 'Trẻ nhỏ, đối với hạt và màng đỏ bọc hạt của quả chín'],
      interactions: [
        'Làm tăng tác dụng của thuốc trị tiểu đường và insulin: đường huyết có thể tụt quá thấp',
      ],
    },
    buy: ['thái lát sấy khô', 'viên nang', 'hạt giống'],
  },
  guava: {
    commonNames: ['Ổi', 'Guava'],
    summary:
      'Cây ăn quả nhỏ có vỏ thân bong từng mảng, được trồng trong vườn khắp vùng nhiệt đới. Ở đâu có ổi, ở đó lá non và búp ổi là bài thuốc trong nhà chữa tiêu chảy.',
    partsUsed: ['Lá non và búp', 'Quả'],
    medicinalUses: [
      {
        use: 'Lá dùng khi bị tiêu chảy đột ngột',
        preparation: 'Nước sắc lá non và búp, hoặc nhai búp với một chút muối',
      },
      {
        use: 'Uống trà lá ổi trong bữa ăn để giảm mức tăng đường huyết',
        preparation: 'Trà lá',
      },
      {
        use: 'Chiết xuất lá cho đau bụng kinh',
        preparation: 'Viên nang chiết xuất lá chuẩn hóa',
      },
    ],
    food: {
      parts: 'Quả',
      notes:
        'Ăn lúc còn giòn, hơi xanh, chấm muối ớt, hoặc ăn chín mềm. Rất giàu vitamin C. Quả xanh gây táo bón.',
    },
    compounds: [
      {
        name: 'Quercetin',
        group: 'Flavonoid',
        foundIn: 'Lá',
        effect: 'Làm giãn thành ruột và giảm nhu động ruột, được cho là lý do giúp giảm tiêu chảy.',
      },
      {
        name: 'Guaijaverin',
        group: 'Flavonoid',
        foundIn: 'Lá',
        effect: 'Kháng khuẩn trong phòng thí nghiệm, kể cả với vi khuẩn gây sâu răng.',
      },
      {
        name: 'Axit ellagic',
        group: 'Polyphenol',
        foundIn: 'Lá và vỏ thân',
        effect: 'Làm se: làm săn niêm mạc ruột và giảm mất nước.',
      },
    ],
    range: {
      native: 'Châu Mỹ nhiệt đới. Được trồng và mọc hoang hóa khắp vùng nhiệt đới và cận nhiệt đới.',
      habitat: 'Vườn nhà, vườn cây ăn quả, ven đường và các bãi cây bụi thứ sinh.',
      harvest: 'Lá non quanh năm. Quả chủ yếu vào mùa mưa.',
    },
    identification: [
      'Vỏ thân nhẵn, màu nâu đồng, bong ra từng mảng',
      'Lá mọc đối, hình bầu dục, gân lõm hằn rõ, vò ra có mùi thơm',
      'Hoa trắng có chùm nhị xòe như chổi lông, sau đó kết quả hình tròn đến hình quả lê',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Táo bón'],
      interactions: ['Trà lá ổi có thể làm tăng tác dụng của thuốc trị tiểu đường'],
      note: 'Tiêu chảy kèm sốt, có máu, hoặc kéo dài quá hai ngày thì cần đi khám bác sĩ; với trẻ nhỏ, việc đầu tiên là bù nước.',
    },
    buy: ['lá khô', 'viên nang chiết xuất lá', 'hạt giống'],
  },
  andrographis: {
    commonNames: ['Xuyên tâm liên', 'Andrographis'],
    summary:
      'Cây một năm thân mảnh, bộ phận nào cũng đắng, được trồng khắp Nam Á và Đông Nam Á. Là một trong số ít cây thuốc có bằng chứng thử nghiệm nhất quán về việc rút ngắn thời gian bị cảm lạnh và đau họng.',
    partsUsed: ['Lá', 'Ngọn mang hoa'],
    medicinalUses: [
      {
        use: 'Uống chiết xuất ngay khi có dấu hiệu đầu tiên của cảm lạnh, đau họng hoặc viêm xoang',
        preparation: 'Viên nén chiết xuất chuẩn hóa, dùng tối đa một tuần',
      },
      {
        use: 'Uống suốt mùa đông để phòng cảm lạnh',
        preparation: 'Viên nén chiết xuất liều thấp',
      },
      {
        use: 'Dùng khi tiêu chảy do nhiễm khuẩn',
        preparation: 'Bột lá hoặc nước sắc',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Andrographolide',
        group: 'Lacton diterpen',
        foundIn: 'Lá',
        effect: 'Chất đắng chính. Chống viêm, và là chất chỉ điểm dùng để chuẩn hóa chiết xuất.',
      },
      {
        name: 'Neoandrographolide',
        group: 'Glycosid diterpen',
        foundIn: 'Lá',
        effect: 'Chống viêm và hạ sốt trong nghiên cứu trên động vật.',
      },
      {
        name: '14-Deoxy-11,12-didehydroandrographolide',
        group: 'Lacton diterpen',
        foundIn: 'Lá và thân',
        effect: 'Làm giãn đường thở và hạ huyết áp trong nghiên cứu trên động vật.',
      },
    ],
    range: {
      native: 'Ấn Độ và Sri Lanka. Được trồng và mọc hoang hóa khắp Đông Nam Á và vùng Caribe.',
      habitat: 'Luống vườn, bờ ruộng, ven đường và bãi đất trống.',
      harvest: 'Cắt ngọn mang lá khi cây bắt đầu ra hoa, khoảng ba tháng sau khi gieo.',
    },
    identification: [
      'Cây một năm mọc thẳng, cao đến 1 m, thân bốn cạnh màu xanh đậm',
      'Lá hẹp, hình mũi mác, nhẵn không lông, mọc đối từng đôi',
      'Hoa nhỏ màu trắng có đốm tím ở môi, sau đó ra quả nang thon, mọc thẳng đứng',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Thai kỳ và khi đang muốn có thai', 'Bệnh tự miễn', 'Trước phẫu thuật'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc chống đông máu và thuốc hạ huyết áp',
        'Có thể làm giảm tác dụng của thuốc ức chế miễn dịch',
      ],
      note: 'Đã ghi nhận các phản ứng dị ứng, có ca nặng. Ngừng dùng ngay khi nổi mẩn hoặc sưng phù. Liều cao gây khó chịu dạ dày.',
    },
    buy: ['khô', 'viên nén chiết xuất', 'hạt giống'],
  },
};
