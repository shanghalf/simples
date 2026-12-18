import type { SpeciesText } from '../types.ts';

export const viD: Record<string, SpeciesText> = {
  'holy-basil': {
    commonNames: ['Hương nhu tía', 'É tía', 'Holy basil'],
    summary:
      'Một loài húng thơm mùi đinh hương, được coi là cây thiêng ở Ấn Độ và hay xào với ớt ở Thái Lan. Được pha trà uống hằng ngày để giảm căng thẳng, với số thử nghiệm nhỏ trên người ngày càng nhiều.',
    partsUsed: ['Lá', 'Ngọn mang hoa'],
    medicinalUses: [
      {
        use: 'Uống hằng ngày khi căng thẳng, lo âu bồn chồn',
        preparation: 'Trà hoặc viên nang cao chiết',
      },
      {
        use: 'Lá dùng để hạ đường huyết lúc đói',
        preparation: 'Bột lá hoặc trà',
      },
      {
        use: 'Xông hơi và uống trà khi cảm lạnh, nghẹt mũi',
        preparation: 'Trà, hoặc lá cho vào nồi nước xông',
      },
    ],
    food: {
      parts: 'Lá',
      notes:
        'Cho vào chảo thật nóng ở phút cuối, cùng tỏi, ớt và thịt băm. Phơi khô thì mất mùi đinh hương.',
    },
    compounds: [
      {
        name: 'Eugenol',
        group: 'Phenylpropanoid',
        foundIn: 'Tinh dầu lá',
        effect: 'Tạo mùi đinh hương. Giảm đau và kháng khuẩn.',
      },
      {
        name: 'Axit ursolic',
        group: 'Triterpen',
        foundIn: 'Lá',
        effect: 'Chống viêm. Làm giảm hormone căng thẳng trong nghiên cứu trên động vật.',
      },
      {
        name: 'Axit rosmarinic',
        group: 'Axit phenolic',
        foundIn: 'Lá',
        effect: 'Chống oxy hóa và chống viêm.',
      },
    ],
    range: {
      native:
        'Từ Ấn Độ và Đông Nam Á đến miền bắc nước Úc. Được trồng trong vườn ở các vùng ấm trên khắp thế giới.',
      habitat: 'Vườn nhà, sân đền chùa, bờ ruộng và bãi đất hoang khô.',
      harvest: 'Hái lá quanh năm ở vùng nhiệt đới. Ngắt bỏ bông hoa để cây ra nhiều lá.',
    },
    identification: [
      'Cây bụi cao tới 60 cm, thân có lông, thường nhuốm tím',
      'Lá nhỏ, mép có răng cưa, hơi có lông tơ',
      'Mùi đinh hương, bông hoa mảnh gồm những hoa nhỏ màu tím nhạt',
    ],
    lookalikes: [
      {
        name: 'Húng quế',
        tell: 'Lá nhẵn bóng, thân không lông, mùi hồi.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ và khi đang muốn có thai', 'Trước phẫu thuật'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc chống đông máu',
        'Có thể làm tăng tác dụng của thuốc trị đái tháo đường',
      ],
    },
    buy: ['lá khô', 'viên nang', 'hạt giống'],
  },
  'java-tea': {
    commonNames: ['Râu mèo', 'Cây bông bạc', 'Java tea'],
    summary:
      'Một cây bụi trồng trong vườn, hoa trắng có nhị dài như râu mèo. Trà lá là thuốc lợi tiểu được dùng khắp Đông Nam Á, và cả trong y học thảo dược châu Âu, để thông rửa đường tiết niệu.',
    partsUsed: ['Lá', 'Ngọn thân'],
    medicinalUses: [
      {
        use: 'Trà giúp tăng lượng nước tiểu khi có rối loạn tiết niệu nhẹ và sỏi thận nhỏ',
        preparation: 'Trà lá khô, uống cùng nhiều nước suốt cả ngày',
      },
      {
        use: 'Uống để hạ huyết áp tăng nhẹ',
        preparation: 'Trà lá hoặc cao chiết',
      },
      {
        use: 'Uống khi bị gút',
        preparation: 'Trà lá',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Sinensetin',
        group: 'Flavon methoxyl hóa',
        foundIn: 'Lá',
        effect:
          'Lợi tiểu trong nghiên cứu trên động vật. Là chất chỉ điểm dùng để đánh giá chất lượng lá.',
      },
      {
        name: 'Eupatorin',
        group: 'Flavon methoxyl hóa',
        foundIn: 'Lá',
        effect: 'Làm giãn mạch máu. Chống viêm trong nghiên cứu phòng thí nghiệm.',
      },
      {
        name: 'Axit rosmarinic',
        group: 'Axit phenolic',
        foundIn: 'Lá',
        effect:
          'Hợp chất phenolic nhiều nhất trong lá. Chống oxy hóa, và bảo vệ thận trong nghiên cứu trên động vật.',
      },
    ],
    range: {
      native: 'Từ Đông Nam Á đến vùng nhiệt đới nước Úc.',
      habitat: 'Vườn nhà, bìa rừng và bờ suối, nơi râm nhẹ.',
      harvest: 'Lá và ngọn thân ngay trước khi ra hoa, mỗi năm vài lứa.',
    },
    identification: [
      'Cây thảo dạng bụi cao tới 1,5 m, thân vuông bốn cạnh, màu tím nhạt',
      'Lá mọc đối, hình thoi, mép có răng cưa thô',
      'Bông hoa màu trắng đến tím hoa cà nhạt, nhị dài gấp đôi cánh hoa',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Phù do suy tim hoặc suy thận', 'Thai kỳ'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc lợi tiểu và thuốc hạ huyết áp',
        'Có thể làm tăng nồng độ lithi',
      ],
    },
    buy: ['lá khô', 'viên nang', 'cây giống'],
  },
  'vietnamese-coriander': {
    commonNames: ['Rau răm', 'Vietnamese coriander'],
    summary:
      'Một loại rau thơm mọc bò ở đất ẩm, vị cay nồng, thơm mùi chanh và hơi giống rau mùi. Ăn kèm trứng vịt lộn, các loại ốc sò và gỏi gà, vì tin rằng rau làm ấm bụng khi ăn đồ “hàn”.',
    partsUsed: ['Lá', 'Ngọn thân'],
    medicinalUses: [
      {
        use: 'Ăn kèm món béo ngậy hoặc đồ “hàn” để phòng đầy hơi và khó chịu bụng',
        preparation: 'Lá tươi, ăn cùng bữa',
      },
      {
        use: 'Lá giã nát đắp lên chỗ hắc lào và vết côn trùng cắn',
        preparation: 'Đắp lá tươi giã nát',
      },
    ],
    food: {
      parts: 'Lá và ngọn non',
      notes:
        'Luôn ăn sống hoặc cho vào sau cùng. Không thể thiếu khi ăn trứng vịt lộn, trong gỏi gà bắp cải và món laksa.',
    },
    compounds: [
      {
        name: 'Decanal',
        group: 'Aldehyd',
        foundIn: 'Tinh dầu lá',
        effect:
          'Cùng với dodecanal tạo nên mùi giống rau mùi. Kháng khuẩn trong thử nghiệm phòng thí nghiệm.',
      },
      {
        name: 'Dodecanal',
        group: 'Aldehyd',
        foundIn: 'Tinh dầu lá',
        effect: 'Mùi cam chanh pha chút xà phòng, cũng có trong lá rau mùi.',
      },
      {
        name: 'Beta-caryophyllene',
        group: 'Sesquiterpen',
        foundIn: 'Tinh dầu lá',
        effect: 'Mùi cay như hạt tiêu. Chống viêm trong nghiên cứu trên động vật.',
      },
    ],
    range: {
      native: 'Đông Nam Á lục địa.',
      habitat: 'Luống rau ẩm, mép ao và bờ ruộng lúa. Trồng trong chậu đặt ngập nước cũng tốt.',
      harvest: 'Quanh năm ở vùng nhiệt đới.',
    },
    identification: [
      'Lá hẹp, nhọn đầu, thường có vệt chữ V màu nâu hạt dẻ sẫm',
      'Thân có đốt, màu đỏ nhạt, chạm đất chỗ nào là bén rễ chỗ đó',
      'Vò nát có mùi cay nồng, thơm chanh như rau mùi',
    ],
    lookalikes: [
      {
        name: 'Nghể răm',
        tell: 'Mọc thẳng đứng, bông hoa rủ xuống, không có mùi rau mùi, vị cay bỏng miệng.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ, nếu ăn nhiều'],
      interactions: [],
    },
    buy: ['cây giống', 'lá khô'],
  },
  mugwort: {
    commonNames: ['Ngải cứu', 'Thuốc cứu', 'Mugwort'],
    summary:
      'Một loài cỏ dại cao, đắng và thơm, mọc ven đường, mặt dưới lá màu trắng bạc. Ở Việt Nam thường rán với trứng để bồi bổ, còn khắp Đông Á thì đốt làm mồi ngải hơ trên các huyệt châm cứu.',
    partsUsed: ['Lá', 'Ngọn mang hoa'],
    medicinalUses: [
      {
        use: 'Ăn, uống hoặc chườm ấm khi đau bụng kinh',
        preparation: 'Lá rán trứng, pha trà, hoặc rang với muối làm túi chườm nóng',
      },
      {
        use: 'Đốt làm mồi ngải hơ gần da khi đau khớp, đau lưng',
        preparation: 'Lá khô để lâu năm, cuộn thành điếu',
      },
      {
        use: 'Trà đắng uống trước bữa ăn khi kém ăn',
        preparation: 'Trà loãng từ ngọn khô',
      },
    ],
    food: {
      parts: 'Lá non và ngọn non',
      notes:
        'Thái nhỏ rán trứng, hầm thuốc bắc với gà hoặc trứng vịt lộn, hoặc giã làm bánh ngải. Đắng dễ chịu. Mỗi lần chỉ nên ăn một ít.',
    },
    compounds: [
      {
        name: 'Thujone',
        group: 'Xeton monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Độc với hệ thần kinh khi dùng lượng lớn, và kích thích tử cung.',
      },
      {
        name: 'Eucalyptol',
        group: 'Monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Mùi thơm mát giống long não. Làm loãng đờm.',
      },
      {
        name: 'Long não',
        group: 'Xeton monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Làm ấm da và giảm đau nhẹ.',
      },
    ],
    range: {
      native: 'Châu Âu, châu Á và Bắc Phi. Đã mọc hoang hóa ở Bắc Mỹ.',
      habitat: 'Ven đường, bờ sông, bãi đất hoang và rìa vườn.',
      harvest: 'Lá non vào mùa xuân. Ngọn hái ngay trước khi hoa nở.',
    },
    identification: [
      'Lá xẻ sâu, mặt trên xanh sẫm, mặt dưới phủ lông trắng như nỉ',
      'Thân có gân dọc, thường ngả tím, cao tới 1,5 m',
      'Mùi thơm giống lá xô thơm, cụm hoa đầu nhỏ xíu màu nâu đỏ xếp thành bông thưa',
    ],
    lookalikes: [
      {
        name: 'Ô đầu',
        tell: 'Lá non cũng xẻ tương tự nhưng bóng, không lông, xanh cả hai mặt và không có mùi.',
      },
      {
        name: 'Cỏ phấn hương',
        tell: 'Lá xẻ nhỏ hơn, giống lá dương xỉ, mặt dưới màu xanh. Phấn hoa của nó là chất gây dị ứng mạnh.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ', 'Cho con bú', 'Dị ứng với cây họ Cúc', 'Động kinh'],
      interactions: [],
      note: 'Lượng dùng như thức ăn thì ổn với hầu hết người lớn. Tránh dùng kéo dài trà đặc hoặc tinh dầu.',
    },
    buy: ['khô', 'điếu ngải', 'hạt giống'],
  },
  'indian-borage': {
    commonNames: ['Húng chanh', 'Tần dày lá', 'Indian borage'],
    summary:
      'Một loại rau thơm trồng chậu, lá dày mọng nước, phủ lông mịn, mùi nồng giống oregano. Trẻ ho là nhà nào cũng nghĩ ngay đến lá húng chanh hấp đường phèn hoặc mật ong.',
    partsUsed: ['Lá'],
    medicinalUses: [
      {
        use: 'Siro trị ho, đau họng và khản tiếng',
        preparation: 'Lá thái nhỏ hấp với đường phèn hoặc mật ong, uống từng thìa',
      },
      {
        use: 'Trà lá khi đầy hơi, khó tiêu',
        preparation: 'Trà lá tươi',
      },
      {
        use: 'Lá vò nát xát lên vết côn trùng đốt, cắn',
        preparation: 'Lá tươi, xát lên da',
      },
    ],
    food: {
      parts: 'Lá',
      notes:
        'Thái nhỏ cho vào canh chua cá, hoặc dùng ở những món cần oregano hay cỏ xạ hương. Mùi rất mạnh: vài lá là đủ.',
    },
    compounds: [
      {
        name: 'Carvacrol',
        group: 'Phenol monoterpen',
        foundIn: 'Tinh dầu lá',
        effect: 'Tạo mùi oregano. Kháng khuẩn và kháng nấm mạnh trong thử nghiệm phòng thí nghiệm.',
      },
      {
        name: 'Thymol',
        group: 'Phenol monoterpen',
        foundIn: 'Tinh dầu lá',
        effect: 'Sát khuẩn. Giảm ho nhờ làm giãn đường thở.',
      },
      {
        name: 'Beta-caryophyllene',
        group: 'Sesquiterpen',
        foundIn: 'Tinh dầu lá',
        effect: 'Chống viêm trong nghiên cứu trên động vật.',
      },
    ],
    range: {
      native: 'Có lẽ từ Đông Phi và Ấn Độ. Được trồng trong chậu khắp vùng nhiệt đới.',
      habitat: 'Chậu cây, ban công và rìa vườn. Cắm cành nào cũng ra rễ.',
      harvest: 'Quanh năm.',
    },
    identification: [
      'Lá dày, giòn, mịn như nhung, mép có răng cưa tròn',
      'Thân mọng nước, mọc bò lan',
      'Chạm nhẹ đã tỏa mùi oregano và cỏ xạ hương rất nồng',
    ],
    lookalikes: [],
    safety: {
      avoidIf: [],
      interactions: [],
      note: 'Không cho trẻ dưới một tuổi dùng các chế phẩm có mật ong. Nhựa cây có thể gây kích ứng da nhạy cảm.',
    },
    buy: ['cây giống', 'lá khô'],
  },
  noni: {
    commonNames: ['Nhàu', 'Cây ngao', 'Noni'],
    summary:
      'Một cây gỗ nhỏ vùng ven biển, lá bóng, quả sần sùi có mùi như pho mát chín. Ở Việt Nam, rễ nhàu ngâm rượu là bài thuốc chữa đau lưng, còn nước ép quả được bán khắp thế giới như một thức uống bồi bổ.',
    partsUsed: ['Quả', 'Rễ', 'Lá'],
    medicinalUses: [
      {
        use: 'Rễ hoặc quả dùng khi đau lưng, cứng khớp',
        preparation: 'Rễ hoặc quả thái lát ngâm rượu gạo, hoặc nước ép quả',
      },
      {
        use: 'Uống để hạ huyết áp cao',
        preparation: 'Nước sắc rễ hoặc nước ép quả',
      },
      {
        use: 'Nước ép dùng làm thuốc bổ toàn thân',
        preparation: 'Nước ép quả lên men',
      },
    ],
    food: {
      parts: 'Quả, và lá non nấu chín làm rau',
      notes:
        'Xét về mùi và vị thì chỉ là món ăn chống đói. Quả chín ăn chấm muối hoặc đường, lá non dùng gói cá nướng hoặc hấp.',
    },
    compounds: [
      {
        name: 'Scopoletin',
        group: 'Coumarin',
        foundIn: 'Quả',
        effect: 'Làm giãn mạch máu và giảm đau trong nghiên cứu trên động vật.',
      },
      {
        name: 'Damnacanthal',
        group: 'Anthraquinon',
        foundIn: 'Rễ',
        effect: 'Chống viêm và an thần trong nghiên cứu trên động vật.',
      },
      {
        name: 'Axit deacetylasperulosidic',
        group: 'Iridoid',
        foundIn: 'Quả',
        effect: 'Iridoid chính của nước ép. Chống oxy hóa.',
      },
    ],
    range: {
      native:
        'Từ Đông Nam Á đến miền bắc nước Úc. Được con người mang đi khắp Thái Bình Dương và vùng nhiệt đới.',
      habitat: 'Bờ biển, bờ sông, bãi dung nham, vườn làng.',
      harvest: 'Quả quanh năm, hái khi chuyển màu nhạt và mềm. Rễ lấy từ cây trưởng thành.',
    },
    identification: [
      'Lá to, bóng, hình bầu dục, gân hằn sâu, mọc đối từng đôi',
      'Hoa nhỏ màu trắng, hình ống, mọc ra từ một khối u xanh',
      'Quả sần sùi, to cỡ củ khoai tây, khi chín chuyển màu trắng vàng trong mờ và có mùi hôi nồng',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Bệnh thận: nước ép chứa nhiều kali', 'Bệnh gan', 'Thai kỳ'],
      interactions: [
        'Có thể làm giảm tác dụng của warfarin',
        'Bổ sung thêm kali khi đang dùng một số thuốc hạ huyết áp',
      ],
      note: 'Đã có báo cáo một số ít trường hợp tổn thương gan khi uống nước ép hằng ngày.',
    },
    buy: ['quả khô', 'nước cốt', 'viên nang'],
  },
  'chamber-bitter': {
    commonNames: ['Chó đẻ răng cưa', 'Diệp hạ châu', 'Chamber bitter'],
    summary:
      'Một loài cỏ dại nhỏ mọc ở vỉa hè và chậu cây, dưới mỗi cành lá mang một hàng quả tí hon. Được dùng khắp châu Á cho gan và cho sỏi tiết niệu.',
    partsUsed: ['Toàn cây'],
    medicinalUses: [
      {
        use: 'Uống khi có bệnh về gan, kể cả viêm gan B mạn tính',
        preparation: 'Nước sắc cây khô, hoặc viên nén cao chiết',
      },
      {
        use: 'Trà giúp tống sỏi thận nhỏ ra ngoài',
        preparation: 'Trà cây khô, uống cùng nhiều nước',
      },
      {
        use: 'Cây giã nát đắp lên mụn nhọt và chỗ mẩn ngứa',
        preparation: 'Đắp cây tươi giã nát',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Corilagin',
        group: 'Ellagitannin',
        foundIn: 'Toàn cây',
        effect: 'Bảo vệ tế bào gan và kháng virus trong nghiên cứu phòng thí nghiệm.',
      },
      {
        name: 'Geraniin',
        group: 'Ellagitannin',
        foundIn: 'Lá',
        effect: 'Chống oxy hóa. Hạ huyết áp trong nghiên cứu trên động vật.',
      },
      {
        name: 'Phyllanthin',
        group: 'Lignan',
        foundIn: 'Lá, có nhiều hơn ở loài diệp hạ châu đắng họ hàng',
        effect: 'Bảo vệ gan trước các chất độc trong nghiên cứu trên động vật.',
      },
    ],
    range: {
      native: 'Châu Á nhiệt đới và cận nhiệt đới. Nay là cỏ dại ở khắp các vùng ấm trên thế giới.',
      habitat: 'Kẽ nứt vỉa hè, chậu cây, luống vườn, bờ ruộng.',
      harvest: 'Thu cả cây vào mùa mưa, khi đang mang quả.',
    },
    identification: [
      'Cây mọc thẳng, cao 20 đến 50 cm, cành bên trông như lá kép lông chim',
      'Lá chét nhỏ hình thuôn, khép lại vào ban đêm',
      'Một hàng quả nhỏ xíu, sần sùi, màu đỏ nhạt treo dưới mỗi cành',
    ],
    lookalikes: [
      {
        name: 'Diệp hạ châu đắng',
        tell: 'Quả xanh, nhẵn, có cuống ngắn, và toàn cây luôn giữ màu xanh. Được dùng theo cùng cách.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ và khi đang muốn có thai', 'Dùng kéo dài mà không được theo dõi y tế'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc trị đái tháo đường và thuốc hạ huyết áp',
        'Có thể làm tăng tác dụng của thuốc lợi tiểu',
      ],
      note: 'Cây không thay thế được thuốc kháng virus điều trị viêm gan B.',
    },
    buy: ['khô', 'viên nén'],
  },
  jiaogulan: {
    commonNames: ['Giảo cổ lam', 'Thất diệp đảm', 'Jiaogulan'],
    summary:
      'Một loài dây leo mảnh vùng núi, thuộc họ Bầu bí, tạo ra một số saponin giống hệt của nhân sâm. Được uống như trà hằng ngày, và đã được thử nghiệm ở Việt Nam trên bệnh đái tháo đường típ 2.',
    partsUsed: ['Lá', 'Thân'],
    medicinalUses: [
      {
        use: 'Trà giúp hạ đường huyết và cải thiện đáp ứng insulin ở người đái tháo đường típ 2',
        preparation: 'Trà lá khô, uống hằng ngày',
      },
      {
        use: 'Uống để hạ cholesterol và mỡ máu',
        preparation: 'Trà hoặc viên nén cao chiết',
      },
      {
        use: 'Uống làm thuốc bổ chống mệt mỏi',
        preparation: 'Trà',
      },
    ],
    food: {
      parts: 'Lá non và ngọn non',
      notes: 'Chủ yếu dùng pha trà, vị đắng ngọt. Ngọn non đôi khi được nấu làm rau.',
    },
    compounds: [
      {
        name: 'Gypenoside',
        group: 'Hỗn hợp saponin triterpen',
        foundIn: 'Lá và thân',
        effect:
          'Hơn một trăm saponin có cấu trúc gần nhau. Chúng kích hoạt AMPK, cảm biến năng lượng của tế bào, trong nghiên cứu phòng thí nghiệm.',
      },
      {
        name: 'Ginsenoside Rb1',
        group: 'Saponin triterpen',
        foundIn: 'Lá',
        effect:
          'Giống hệt một saponin chính của nhân sâm. Cải thiện độ nhạy insulin trong nghiên cứu trên động vật.',
      },
      {
        name: 'Rutin',
        group: 'Flavonoid',
        foundIn: 'Lá',
        effect: 'Chống oxy hóa. Làm bền các mạch máu nhỏ.',
      },
    ],
    range: {
      native: 'Từ miền nam Trung Quốc và miền bắc Việt Nam đến Nhật Bản, Ấn Độ và Malaysia.',
      habitat: 'Bìa rừng và bụi rậm vùng núi, nơi râm mát và ẩm. Được trồng rộng rãi để làm trà.',
      harvest: 'Thân mang lá, từ mùa hè đến mùa thu.',
    },
    identification: [
      'Thân leo mảnh, có tua cuốn chẻ đôi',
      'Lá gồm năm, đôi khi bảy lá chét có răng cưa, xòe ra như chân chim',
      'Hoa hình sao nhỏ xíu màu vàng lục, sau đó là quả mọng đen to bằng hạt đậu',
    ],
    lookalikes: [
      {
        name: 'Vác Nhật',
        tell: 'Dây leo thô hơn, thuộc họ Nho, thân mọng nước, đĩa hoa màu hồng cam và không có vị đắng ngọt.',
      },
    ],
    safety: {
      avoidIf: ['Thai kỳ', 'Bệnh tự miễn'],
      interactions: [
        'Làm tăng tác dụng của thuốc trị đái tháo đường: cần theo dõi hạ đường huyết',
        'Có thể làm tăng tác dụng của thuốc chống đông máu',
      ],
    },
    buy: ['lá khô', 'viên nang', 'hạt giống'],
  },
  'wood-ear': {
    commonNames: ['Mộc nhĩ', 'Nấm mèo', 'Hairy wood ear'],
    summary:
      'Một loài nấm dạng thạch, dai, hình cái tai, mọc trên cành cây chết, chợ nào cũng bán dạng khô. Người ta ăn vì độ giòn sần sật hơn là vì hương vị, và từ lâu tin rằng nó giúp máu lưu thông.',
    partsUsed: ['Quả thể'],
    medicinalUses: [
      {
        use: 'Ăn thường xuyên để máu không quá dễ đông',
        preparation: 'Nấu chín, dùng như thức ăn',
      },
      {
        use: 'Ăn để hạ cholesterol',
        preparation: 'Nấu chín, dùng như thức ăn',
      },
    ],
    food: {
      parts: 'Cả quả thể, tươi hoặc khô',
      notes:
        'Ngâm mộc nhĩ khô cho mềm, cắt bỏ chân cứng, rồi thái sợi cho vào món xào, nem rán, canh và các món thịt hấp. Luôn phải nấu chín.',
    },
    compounds: [
      {
        name: 'Beta-glucan',
        group: 'Polysaccharid',
        foundIn: 'Thành tế bào',
        effect: 'Chất xơ hòa tan. Hạ cholesterol và làm chậm đông máu trong nghiên cứu trên động vật.',
      },
      {
        name: 'Adenosine',
        group: 'Nucleosid',
        foundIn: 'Quả thể',
        effect: 'Ngăn tiểu cầu kết dính, nhiều khả năng là lý do mộc nhĩ có tiếng làm loãng máu.',
      },
      {
        name: 'Melanin',
        group: 'Sắc tố',
        foundIn: 'Mặt ngoài',
        effect: 'Tạo màu sẫm. Chống oxy hóa trong thử nghiệm phòng thí nghiệm.',
      },
    ],
    range: {
      native: 'Vùng nhiệt đới và cận nhiệt đới trên khắp thế giới.',
      habitat: 'Cành và thân gỗ chết của cây lá rộng, mọc thành cụm, sau mưa.',
      harvest: 'Mùa mưa. Mộc nhĩ bán ngoài hàng đều là nấm trồng.',
    },
    identification: [
      'Hình tai hoặc hình chén, 3 đến 15 cm, dai và sền sệt như thạch khi ướt',
      'Mặt trong nhẵn, màu nâu tím',
      'Mặt ngoài phủ lớp lông mịn màu xám như nỉ',
    ],
    lookalikes: [
      {
        name: 'Nấm bơ phù thủy và các loài nấm dạng thạch khác',
        tell: 'Là những khối không có hình dạng rõ hoặc nếp gấp như bộ não, không có hình tai và không có mặt lưng phủ lông.',
      },
    ],
    safety: {
      avoidIf: ['Trước phẫu thuật, nếu ăn nhiều'],
      interactions: ['Ăn nhiều và thường xuyên có thể làm tăng tác dụng của thuốc chống đông máu'],
      note: 'Không ngâm quá vài giờ ở nhiệt độ phòng: mộc nhĩ ngâm rồi để quá lâu đã gây ra những vụ ngộ độc do vi khuẩn làm chết người.',
    },
    buy: ['khô', 'phôi nấm'],
  },
  'straw-mushroom': {
    commonNames: ['Nấm rơm', 'Paddy straw mushroom'],
    summary:
      'Loài nấm nhỏ màu nâu xám được trồng trên rơm rạ khắp Đông Nam Á và hái khi còn ở dạng trứng. Là thức ăn ngon nhưng có một loài rất giống gây chết người, nguyên nhân của nhiều vụ ngộ độc lặp đi lặp lại ở người châu Á di cư ra nước ngoài.',
    partsUsed: ['Quả thể'],
    medicinalUses: [
      {
        use: 'Ăn như một thực phẩm ít béo, được cho là giúp hạ cholesterol',
        preparation: 'Nấu chín, dùng như thức ăn',
      },
      {
        use: 'Ăn để bồi bổ khi mới ốm dậy',
        preparation: 'Nấu canh hoặc cháo',
      },
    ],
    food: {
      parts: 'Nấm búp còn ở dạng “trứng” và mũ nấm non',
      notes:
        'Mềm mượt, vị dịu. Kho tiêu, hoặc cho vào canh, lẩu và món xào. Phải nấu chín kỹ: nấm sống chứa một độc tố bị nhiệt phá hủy.',
    },
    compounds: [
      {
        name: 'Ergothioneine',
        group: 'Axit amin',
        foundIn: 'Quả thể',
        effect: 'Chất chống oxy hóa mà cơ thể người không tự tạo được và chủ yếu lấy từ nấm.',
      },
      {
        name: 'Beta-glucan',
        group: 'Polysaccharid',
        foundIn: 'Thành tế bào',
        effect: 'Điều hòa miễn dịch trong nghiên cứu phòng thí nghiệm và trên động vật.',
      },
      {
        name: 'Volvatoxin A',
        group: 'Protein',
        foundIn: 'Quả thể sống',
        effect: 'Gây tổn thương tế bào cơ tim trong nghiên cứu phòng thí nghiệm. Bị phá hủy khi nấu chín.',
      },
    ],
    range: {
      native:
        'Châu Á nhiệt đới và cận nhiệt đới. Được trồng rộng rãi, và gặp trên các đống phân ủ ở vùng ấm.',
      habitat: 'Rơm rạ mục, phân ủ, dăm gỗ và các phế thải thực vật khác, nơi nóng ẩm.',
      harvest: 'Những tháng nóng, mưa nhiều. Ở vùng nhiệt đới được trồng quanh năm.',
    },
    identification: [
      'Lúc đầu là một quả trứng màu nâu xám bọc trong lớp màng, về sau màng còn lại thành cái bao ở gốc',
      'Mũ màu xám, có vân mượt như tơ, sẫm hơn ở giữa',
      'Phiến nấm chuyển sang màu hồng, dấu bào tử màu hồng, cuống không có vòng',
    ],
    lookalikes: [
      {
        name: 'Nấm mũ tử thần',
        tell: 'Phiến nấm trắng và luôn giữ màu trắng, dấu bào tử màu trắng, cuống có vòng như cái váy, và mọc từ đất dưới tán cây, không bao giờ mọc trên rơm.',
      },
    ],
    safety: {
      avoidIf: ['Hái nấm mọc hoang ở ngoài vùng nhiệt đới'],
      interactions: [],
      note: 'Hãy mua hoặc tự trồng. Nấm mũ tử thần non ở giai đoạn trứng trông gần như y hệt, và nửa cái mũ nấm đã đủ gây chết người.',
    },
    buy: ['khô', 'meo giống', 'phôi nấm'],
  },
  'snow-fungus': {
    commonNames: ['Nấm tuyết', 'Mộc nhĩ trắng', 'Ngân nhĩ', 'Snow fungus'],
    summary:
      'Một loài nấm dạng thạch màu trắng trong, hình như bông hoa xếp nếp, được ninh làm chè khắp Đông Á. Được chuộng vì làm dịu, làm ẩm cơn ho khan và, gần đây hơn, làm thành phần mỹ phẩm dưỡng da.',
    partsUsed: ['Quả thể'],
    medicinalUses: [
      {
        use: 'Chè nấm tuyết cho ho khan và khô họng',
        preparation: 'Ninh mềm với đường phèn, hạt sen và táo đỏ',
      },
      {
        use: 'Polysaccharid trong kem bôi và đồ uống giúp da giữ ẩm',
        preparation: 'Chiết xuất trong mỹ phẩm dưỡng da, hoặc nấm nấu chín dùng như thức ăn',
      },
      {
        use: 'Chiết xuất polysaccharid hỗ trợ duy trì số lượng bạch cầu trong thời gian điều trị ung thư',
        preparation: 'Polysaccharid tinh chế, như được dùng tại các bệnh viện Trung Quốc',
      },
    ],
    food: {
      parts: 'Cả quả thể, thường bán dạng khô',
      notes:
        'Gần như không có vị. Ngâm nước, cắt bỏ chân cứng màu vàng, rồi ninh một giờ hoặc lâu hơn cho đến khi nấm mềm và nước sánh lại.',
    },
    compounds: [
      {
        name: 'Glucuronoxylomannan',
        group: 'Polysaccharid',
        foundIn: 'Quả thể',
        effect:
          'Giữ được lượng nước gấp nhiều lần khối lượng của nó. Điều hòa miễn dịch trong nghiên cứu phòng thí nghiệm và trên động vật.',
      },
      {
        name: 'Ergosterol',
        group: 'Sterol',
        foundIn: 'Màng tế bào',
        effect: 'Chuyển thành vitamin D2 dưới ánh nắng hoặc tia cực tím.',
      },
    ],
    range: {
      native: 'Vùng nhiệt đới và cận nhiệt đới trên khắp thế giới, lan đến cả vùng ôn đới ấm.',
      habitat: 'Cành chết của cây lá rộng, nơi nó sống nhờ một loài nấm khác trong gỗ.',
      harvest: 'Mùa mưa. Nấm bán ngoài hàng đều là nấm trồng.',
    },
    identification: [
      'Cụm nấm trắng, trong mờ, dạng thạch, gồm những cánh mỏng lượn sóng, rộng 5 đến 10 cm',
      'Mọc trực tiếp trên gỗ chết của cây lá rộng',
      'Khi khô thì co lại, cứng và ngả vàng, gặp nước lại nở ra',
    ],
    lookalikes: [
      {
        name: 'Các loài nấm dạng thạch màu trắng',
        tell: 'Đục, sần thành cục và giống bộ não, chứ không xòe thành cánh và trong mờ.',
      },
    ],
    safety: {
      avoidIf: [],
      interactions: ['Ăn nhiều có thể làm tăng tác dụng của thuốc chống đông máu'],
      note: 'Cũng như mộc nhĩ, không ngâm lâu ở nhiệt độ phòng.',
    },
    buy: ['khô', 'bột chiết xuất', 'phôi nấm'],
  },
};
