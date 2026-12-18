import type { SpeciesText } from '../types.ts';

export const viB: Record<string, SpeciesText> = {
  'ginger': {
    commonNames: ['Gừng', 'Sinh khương', 'Ginger'],
    summary:
      'Một loại gia vị nhiệt đới được trồng ít nhất ba nghìn năm nay và không gặp ở dạng mọc hoang. Công dụng chống buồn nôn của gừng thuộc hàng được chứng minh rõ nhất trong thuốc thảo dược.',
    partsUsed: ['Thân rễ (củ)'],
    medicinalUses: [
      {
        use: 'Giảm buồn nôn khi mang thai, sau phẫu thuật và trong đợt hóa trị',
        preparation:
          'Khoảng 1 g gừng khô mỗi ngày, chia nhiều lần, dưới dạng viên nang, trà hoặc trong món ăn',
      },
      {
        use: 'Cao chiết dùng cho thóai hóa khớp và đau bụng kinh',
        preparation: 'Viên nang bột khô hoặc cao chiết',
      },
      {
        use: 'Trà nóng dùng khi cảm lạnh và đau họng',
        preparation: 'Gừng tươi thái lát hãm nước nóng với chanh và mật ong',
      },
    ],
    food: {
      parts: 'Thân rễ (củ)',
      notes: 'Dùng tươi, khô, ngâm chua hoặc làm mứt. Khi phơi sấy, gingerol chuyển thành shogaol cay hơn.',
    },
    compounds: [
      {
        name: '6-Gingerol',
        group: 'Xeton phenolic',
        foundIn: 'Củ tươi',
        effect:
          'Hợp chất cay chính. Chặn thụ thể serotonin ở ruột, được cho là cơ chế chống buồn nôn.',
      },
      {
        name: '6-Shogaol',
        group: 'Xeton phenolic',
        foundIn: 'Củ khô hoặc đã nấu chín',
        effect:
          'Sinh ra từ gingerol khi phơi sấy. Cay hơn, và chống viêm mạnh hơn trong thử nghiệm ở phòng thí nghiệm.',
      },
      {
        name: 'Zingerone',
        group: 'Xeton phenolic',
        foundIn: 'Củ đã nấu chín',
        effect: 'Sinh ra khi nấu. Tạo vị cay ngọt của bánh gừng.',
      },
      {
        name: 'Zingiberene',
        group: 'Sesquiterpen',
        foundIn: 'Tinh dầu',
        effect: 'Hợp chất tạo mùi thơm chính.',
      },
    ],
    range: {
      native: 'Vùng hải đảo Đông Nam Á. Không gặp ở dạng mọc hoang; được trồng khắp vùng nhiệt đới.',
      habitat: 'Trồng ở vùng nhiệt đới và cận nhiệt đới ẩm. Ở nơi khác thì trồng chậu trong nhà kính.',
      harvest: 'Thu củ sau khi trồng tám đến mười tháng, lúc lá tàn.',
    },
    identification: [
      'Chồi mang lá trông như cây sậy, cao khoảng 1 m',
      'Lá hẹp, xếp thành hai dãy',
      'Củ sần sùi nhiều nhánh, thơm, màu vàng nhạt',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Sỏi mật, khi dùng liều cao'],
      interactions: [
        'Liều cao có thể làm tăng tác dụng của thuốc chống đông máu',
        'Có thể làm tăng tác dụng của thuốc trị tiểu đường và thuốc hạ huyết áp',
      ],
    },
    buy: ['củ tươi', 'bột', 'viên nang', 'trà túi lọc'],
  },
  'turmeric': {
    commonNames: ['Nghệ', 'Nghệ vàng', 'Turmeric'],
    summary:
      'Một loài họ hàng của gừng có củ màu cam tươi, giữ vai trò trung tâm trong ẩm thực Nam Á và y học Ayurveda. Sắc tố curcumin của nghệ là một trong những hợp chất thực vật được nghiên cứu nhiều nhất.',
    partsUsed: ['Thân rễ (củ)'],
    medicinalUses: [
      {
        use: 'Cao chiết curcumin giảm đau và cứng khớp do thóai hóa khớp',
        preparation: 'Cao chiết curcumin chuẩn hóa, ở dạng bào chế giúp hấp thu tốt hơn',
      },
      {
        use: 'Dùng khi khó tiêu và đầy hơi',
        preparation: 'Bột khô cho vào món ăn hoặc viên nang',
      },
      {
        use: 'Cải thiện nhẹ mỡ máu và đường huyết trong một số thử nghiệm',
        preparation: 'Cao chiết curcumin',
      },
    ],
    food: {
      parts: 'Thân rễ (củ)',
      notes:
        'Dùng tươi hoặc khô làm gia vị và chất tạo màu vàng. Curcumin hấp thu kém: tiêu đen và chất béo giúp hấp thu tốt hơn.',
    },
    compounds: [
      {
        name: 'Curcumin',
        group: 'Curcuminoid',
        foundIn: 'Thân rễ, 2 đến 5%',
        effect:
          'Sắc tố màu vàng. Làm dịu các tín hiệu gây viêm NF-kB và COX-2. Dùng riêng thì hấp thu kém.',
      },
      {
        name: 'Demethoxycurcumin',
        group: 'Curcuminoid',
        foundIn: 'Thân rễ',
        effect: 'Tác dụng giống curcumin và bền hơn một chút.',
      },
      {
        name: 'ar-Turmerone',
        group: 'Sesquiterpen',
        foundIn: 'Tinh dầu',
        effect: 'Chống viêm. Giúp tăng hấp thu curcumin trong nghiên cứu trên tế bào.',
      },
    ],
    range: {
      native: 'Nam Á. Chỉ gặp ở dạng cây trồng.',
      habitat: 'Trồng ở vùng nhiệt đới nóng ẩm.',
      harvest: 'Thu củ sau khi trồng bảy đến mười tháng, lúc lá ngả vàng.',
    },
    identification: [
      'Lá to hình mái chèo, dài tới 1 m',
      'Cụm hoa hình nón gồm các lá bắc màu nhạt, mang hoa nhỏ màu vàng',
      'Củ bên trong màu cam tươi',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Tắc đường mật hoặc sỏi mật', 'Thực phẩm bổ sung liều cao trong thai kỳ'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc chống đông máu',
        'Thực phẩm bổ sung có thêm piperine có thể làm tăng nồng độ của các thuốc khác',
      ],
      note: 'Đã có một số ít ca tổn thương gan liên quan đến thực phẩm bổ sung curcumin dạng hấp thu cao. Dùng làm gia vị thì an toàn.',
    },
    buy: ['bột', 'củ tươi', 'viên nang curcumin'],
  },
  'hawthorn': {
    commonNames: ['Táo gai', 'Sơn tra', 'Hawthorn'],
    summary:
      'Loài cây có gai làm nên xương sống của các hàng rào cây bụi ở châu Âu, trắng xóa hoa vào tháng Năm và đỏ rực quả vào mùa thu. Là cây thuốc tim mạch chính của y học thảo dược phương Tây.',
    partsUsed: ['Lá và hoa', 'Quả'],
    medicinalUses: [
      {
        use: 'Cao chiết lá và hoa dùng kèm điều trị chuẩn trong suy tim mạn tính nhẹ. Cao chiết cải thiện triệu chứng trong các thử nghiệm; một thử nghiệm lớn không thấy tác dụng lên tỷ lệ sống còn.',
        preparation: 'Cao chiết chuẩn hóa, có bác sĩ theo dõi',
      },
      {
        use: 'Dùng khi huyết áp tăng nhẹ và đánh trống ngực do căng thẳng thần kinh',
        preparation: 'Trà hoặc cồn thuốc từ lá và hoa, dùng trong vài tuần',
      },
    ],
    food: {
      parts: 'Quả và lá non',
      notes:
        'Quả dùng làm mứt đông, tương ketchup và mứt quả cán mỏng sau khi lọc bỏ hạt. Lá non mùa xuân nhấm nháp có vị bùi.',
    },
    compounds: [
      {
        name: 'Procyanidin B2',
        group: 'Procyanidin oligome',
        foundIn: 'Lá, hoa và quả',
        effect:
          'Được cho là quan trọng nhất đối với tim: cải thiện lưu lượng máu trong cơ tim và làm tim co bóp mạnh hơn trong nghiên cứu ở phòng thí nghiệm.',
      },
      {
        name: 'Vitexin',
        group: 'Glycosid flavon',
        foundIn: 'Lá và hoa',
        effect: 'Làm giãn mạch vành trong nghiên cứu trên động vật.',
      },
      {
        name: 'Hyperoside',
        group: 'Flavonoid',
        foundIn: 'Hoa',
        effect:
          'Chống oxy hóa. Bảo vệ tế bào tim khỏi tổn thương do thiếu oxy trong thử nghiệm ở phòng thí nghiệm.',
      },
    ],
    range: {
      native: 'Châu Âu, tây bắc châu Phi và Tây Á. Được du nhập vào Bắc Mỹ, Úc và New Zealand.',
      habitat: 'Hàng rào cây bụi, trảng cây bụi, bìa rừng và sườn đồi trống.',
      harvest: 'Cành mang hoa vào cuối xuân. Quả vào mùa thu.',
    },
    identification: [
      'Cây bụi hoặc cây gỗ nhỏ có gai',
      'Lá nhỏ, xẻ thùy sâu',
      'Hoa trắng năm cánh vào cuối xuân, sau đó là quả đỏ sẫm có một hạt cứng',
    ],
    lookalikes: [
      {
        name: 'Midland hawthorn',
        tell: 'Lá xẻ thùy nông hơn và quả có hai hoặc ba hạt cứng. Dùng theo cùng cách.',
      },
    ],
    safety: {
      avoidIf: ['Tự chữa bệnh tim: đau ngực và khó thở cần đi khám bác sĩ'],
      interactions: [
        'Làm tăng tác dụng của digoxin, thuốc chẹn beta và các thuốc hạ huyết áp khác',
        'Có thể làm tăng tác dụng của thuốc nhóm nitrat',
      ],
    },
    buy: ['lá và hoa khô', 'quả khô', 'cồn thuốc', 'cây giống'],
  },
  'lemon-balm': {
    commonNames: ['Tía tô đất', 'Lemon balm'],
    summary:
      'Một loài thuộc họ bạc hà có mùi chanh, được ong ưa thích và trồng trong vườn tu viện từ thời Trung cổ làm thảo dược giúp dịu thần kinh.',
    partsUsed: ['Lá'],
    medicinalUses: [
      {
        use: 'Trà hoặc cao chiết dùng khi căng thẳng, bồn chồn và lo âu nhẹ',
        preparation: 'Trà lá tươi hoặc cao chiết chuẩn hóa',
      },
      {
        use: 'Dùng cùng nữ lang khi ngủ không yên giấc',
        preparation: 'Viên nén cao chiết phối hợp, hoặc trà uống buổi tối',
      },
      {
        use: 'Kem bôi mụn rộp môi ngay khi vừa thấy châm chích',
        preparation: 'Kem chứa cao chiết đậm đặc, bôi vài lần mỗi ngày',
      },
      {
        use: 'Trà dùng khi dạ dày khó chịu do căng thẳng',
        preparation: 'Trà uống sau bữa ăn',
      },
    ],
    food: {
      parts: 'Lá',
      notes:
        'Dùng tươi trong trà, đồ uống lạnh, salad trái cây và ăn kèm cá. Khi phơi khô thì mất gần hết mùi thơm.',
    },
    compounds: [
      {
        name: 'Axit rosmarinic',
        group: 'Axit phenolic',
        foundIn: 'Lá',
        effect:
          'Làm chậm sự phân hủy GABA, chất giúp dịu thần kinh, trong nghiên cứu ở phòng thí nghiệm. Ngăn virus gây mụn rộp môi bám vào tế bào.',
      },
      {
        name: 'Citral',
        group: 'Aldehyd monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Tạo mùi chanh. An thần nhẹ trong nghiên cứu trên động vật.',
      },
      {
        name: 'Citronellal',
        group: 'Aldehyd monoterpen',
        foundIn: 'Tinh dầu',
        effect: 'Góp phần tạo mùi thơm và tác dụng làm dịu.',
      },
    ],
    range: {
      native: 'Nam Âu, vùng Địa Trung Hải và Tây Á. Đã mọc tự nhiên hóa ở nhiều nơi.',
      habitat: 'Vườn nhà, bờ rào và đất hoang gần nhà ở.',
      harvest: 'Hái lá trước khi cây ra hoa, vào cuối xuân và mùa hè.',
    },
    identification: [
      'Thân vuông, lá nhăn, mép có răng cưa, giống lá tầm ma',
      'Vò lá có mùi chanh rất rõ',
      'Hoa nhỏ màu trắng mọc thành vòng ở nách lá',
    ],
    lookalikes: [
      {
        name: 'White dead-nettle',
        tell: 'Không có mùi chanh, hoa to hơn và có hình mũ trùm.',
      },
    ],
    safety: {
      avoidIf: ['Suy giáp: cây có thể cản trở hormone tuyến giáp'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc an thần',
        'Có thể cản trở tác dụng của thuốc tuyến giáp',
      ],
    },
    buy: ['lá khô', 'trà túi lọc', 'cồn thuốc', 'cây giống'],
  },
  'reishi': {
    commonNames: ['Nấm linh chi', 'Linh chi đỏ', 'Reishi'],
    summary:
      'Một loài nấm mọc thành tai trên gỗ, bề mặt bóng như sơn mài, quá cứng và đắng nên không ăn được, đã được dùng trong y học Đông Á suốt hai nghìn năm. Phần lớn linh chi bán trên thị trường là loài châu Á có họ hàng gần, Ganoderma lingzhi.',
    partsUsed: ['Quả thể', 'Bào tử'],
    medicinalUses: [
      {
        use: 'Dùng bổ trợ cho điều trị ung thư chính thống, nhằm hỗ trợ chức năng miễn dịch',
        preparation: 'Cao chiết nước nóng. Tuyệt đối không dùng thay cho điều trị.',
      },
      {
        use: 'Dùng khi mất ngủ và mệt mỏi',
        preparation: 'Thái lát, đun nhỏ lửa một giờ trở lên, hoặc dùng bột cao chiết',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Axit ganoderic A',
        group: 'Triterpen khung lanostan',
        foundIn: 'Quả thể',
        effect:
          'Vị đắng. Chống viêm và bảo vệ gan trong nghiên cứu ở phòng thí nghiệm và trên động vật. Tan trong cồn, không tan trong nước.',
      },
      {
        name: 'Beta-glucan',
        group: 'Polysaccharid',
        foundIn: 'Thành tế bào',
        effect:
          'Được các thụ thể trên tế bào miễn dịch nhận diện, đưa đại thực bào và tế bào diệt tự nhiên vào trạng thái sẵn sàng. Chiết được bằng nước nóng.',
      },
      {
        name: 'Ergosterol',
        group: 'Sterol',
        foundIn: 'Màng tế bào',
        effect: 'Chất tương ứng với cholesterol ở nấm. Chuyển thành vitamin D2 dưới ánh nắng.',
      },
    ],
    range: {
      native:
        'Châu Âu và một phần châu Á, trên cây gỗ lá rộng. Các loài họ hàng gần có khắp châu Á và Bắc Mỹ.',
      habitat:
        'Ở gốc cây gỗ lá rộng còn sống hoặc đã chết, nhất là sồi. Cũng mọc trên gốc cây đã chặt và rễ vùi dưới đất.',
      harvest: 'Mùa hè đến mùa thu. Tai nấm già tồn tại qua mùa đông.',
    },
    identification: [
      'Mũ nấm hình quả thận, mặt trên màu nâu đỏ, bóng như quét vecni',
      'Thường có cuống sẫm màu, bóng như sơn mài, đính lệch một bên',
      'Mặt lỗ màu trắng, chạm vào thì thâm nâu, và bụi bào tử màu nâu',
    ],
    lookalikes: [
      {
        name: 'Nấm cổ linh chi',
        tell: 'Lớp vỏ xỉn màu nâu xám và không có cuống.',
      },
      {
        name: 'Hemlock varnish shelf',
        tell: 'Mọc trên cây lá kim ở Bắc Mỹ. Dùng theo cùng cách.',
      },
    ],
    safety: {
      avoidIf: ['Trước phẫu thuật hoặc khi có rối loạn chảy máu', 'Thai kỳ và cho con bú'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc chống đông máu và thuốc chống kết tập tiểu cầu',
        'Có thể làm tăng tác dụng của thuốc hạ huyết áp và thuốc trị tiểu đường',
        'Có thể làm giảm tác dụng của thuốc ức chế miễn dịch',
      ],
      note: 'Đã có một số ít báo cáo về tổn thương gan sau nhiều tháng dùng bột linh chi.',
    },
    buy: ['thái lát khô', 'bột cao chiết', 'viên nang', 'phôi nấm'],
  },
  'lions-mane': {
    commonNames: ['Nấm hầu thủ', 'Nấm đầu khỉ', 'Lion’s mane'],
    summary:
      'Một thác gai trắng buông rủ, mọc ra từ vết thương trên cây dẻ gai và sồi già. Là nấm ăn ngon, và là loài nấm được nghiên cứu nhiều nhất về tác dụng lên sự phát triển của dây thần kinh.',
    partsUsed: ['Quả thể', 'Hệ sợi nấm'],
    medicinalUses: [
      {
        use: 'Dùng khi trí nhớ suy giảm nhẹ ở người cao tuổi',
        preparation: 'Khoảng 3 g bột khô mỗi ngày trong thử nghiệm được biết đến nhiều nhất, dùng 16 tuần',
      },
      {
        use: 'Dùng khi tâm trạng trầm buồn và lo âu',
        preparation: 'Bột hoặc cao chiết',
      },
      {
        use: 'Dùng khi viêm dạ dày, theo y học cổ truyền Trung Quốc',
        preparation: 'Nấu chín làm món ăn hoặc dùng cao chiết',
      },
    ],
    food: {
      parts: 'Toàn bộ quả thể',
      notes: 'Xé ra thành sợi, kết cấu giống thịt cua. Rán chậm với bơ đến khi các mép ngả vàng nâu.',
    },
    compounds: [
      {
        name: 'Hericenone C',
        group: 'Meroterpenoid thơm',
        foundIn: 'Quả thể',
        effect: 'Kích thích tế bào nuôi cấy tạo ra yếu tố tăng trưởng thần kinh.',
      },
      {
        name: 'Erinacine A',
        group: 'Diterpenoid khung cyathan',
        foundIn: 'Chỉ có trong hệ sợi nấm',
        effect:
          'Kích thích mạnh việc tạo yếu tố tăng trưởng thần kinh trong nghiên cứu ở phòng thí nghiệm và trên động vật. Vào được não ở chuột.',
      },
      {
        name: 'Beta-glucan',
        group: 'Polysaccharid',
        foundIn: 'Thành tế bào',
        effect: 'Điều hòa miễn dịch, và là thức ăn cho vi khuẩn đường ruột.',
      },
      {
        name: 'Ergothioneine',
        group: 'Axit amin',
        foundIn: 'Quả thể',
        effect: 'Chất chống oxy hóa mà cơ thể người không tự tạo được, chủ yếu lấy từ nấm.',
      },
    ],
    range: {
      native: 'Rừng lá rộng ôn đới ở châu Âu, châu Á và Bắc Mỹ.',
      habitat: 'Vết thương trên cây dẻ gai và sồi già còn sống, hoặc trên thân cây đã đổ của chúng.',
      harvest: 'Cuối hè và mùa thu.',
    },
    identification: [
      'Một khối trắng duy nhất gồm các gai rủ xuống, mỗi gai dài 1 đến 5 cm',
      'Không có mũ và không có cuống thật sự. Ngả vàng khi già.',
      'Mọc ra từ vết thương trên thân cây gỗ lá rộng',
    ],
    lookalikes: [
      {
        name: 'Coral tooth',
        tell: 'Phân nhánh, gai ngắn mọc dọc theo các nhánh. Cũng ăn được.',
      },
    ],
    safety: {
      avoidIf: ['Đã biết dị ứng với nấm'],
      interactions: [],
      note: 'Được pháp luật bảo vệ ở Vương quốc Anh và nằm trong sách đỏ ở phần lớn châu Âu. Không hái nấm mọc hoang ở những nơi đó: hãy mua nấm trồng.',
    },
    buy: ['tươi', 'khô', 'bột cao chiết', 'phôi nấm'],
  },
  'turkey-tail': {
    commonNames: ['Nấm vân chi', 'Turkey tail'],
    summary:
      'Những tai nấm mỏng có vân vòng, mọc trên gỗ cây lá rộng đã chết ở hầu như khắp nơi trên thế giới. Là nguồn của hai loại cao chiết tinh chế được dùng kèm hóa trị ở Nhật Bản và Trung Quốc.',
    partsUsed: ['Quả thể', 'Hệ sợi nấm'],
    medicinalUses: [
      {
        use: 'Hai cao chiết tinh chế PSK và PSP dùng kèm hóa trị. Các thử nghiệm ở Nhật Bản cho thấy tỷ lệ sống còn tốt hơn ở ung thư dạ dày và ung thư đại trực tràng. Đây là cao chiết kê đơn, không phải trà tự nấu ở nhà.',
        preparation: 'PSK kê đơn, khoảng 3 g mỗi ngày, cùng với điều trị chính thống',
      },
      {
        use: 'Trà hoặc bột làm thuốc bổ miễn dịch nói chung',
        preparation: 'Tai nấm khô đun nhỏ lửa một giờ',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'PSK (krestin)',
        group: 'Beta-glucan liên kết protein',
        foundIn: 'Hệ sợi nấm',
        effect:
          'Hoạt hóa tế bào T và tế bào diệt tự nhiên. Được cấp phép ở Nhật Bản từ năm 1977 làm thuốc bổ trợ trong điều trị ung thư.',
      },
      {
        name: 'PSP',
        group: 'Beta-glucan liên kết protein',
        foundIn: 'Hệ sợi nấm của một chủng Trung Quốc',
        effect: 'Tương tự PSK. Làm tăng các chỉ số miễn dịch trong những thử nghiệm nhỏ.',
      },
      {
        name: 'Ergosterol',
        group: 'Sterol',
        foundIn: 'Màng tế bào',
        effect: 'Chuyển thành vitamin D2 dưới ánh nắng.',
      },
    ],
    range: {
      native: 'Khắp thế giới, ở bất cứ nơi nào có gỗ cây lá rộng đã chết.',
      habitat: 'Gốc cây, khúc gỗ và cành rụng của cây gỗ lá rộng, mọc thành nhiều tầng xếp chồng lên nhau.',
      harvest: 'Quanh năm. Tươi nhất vào mùa thu và mùa đông.',
    },
    identification: [
      'Tai nấm mỏng, dai như da, hình quạt, xếp chồng thành nhiều tầng',
      'Mặt trên mịn như nhung, có các vân đồng tâm màu nâu, xám, xanh lam và kem',
      'Mặt dưới màu trắng đến kem, có lỗ rất nhỏ, ba đến năm lỗ trên mỗi milimét',
    ],
    lookalikes: [
      {
        name: 'False turkey tail',
        tell: 'Mặt dưới nhẵn, không có lỗ.',
      },
      {
        name: 'Hairy bracket',
        tell: 'Dày hơn, màu xám và có lông, vân mờ hơn.',
      },
    ],
    safety: {
      avoidIf: ['Dùng thay cho điều trị ung thư'],
      interactions: ['Có thể làm giảm tác dụng của thuốc ức chế miễn dịch'],
    },
    buy: ['khô', 'bột cao chiết', 'viên nang'],
  },
  'chaga': {
    commonNames: ['Nấm chaga', 'Chaga'],
    summary:
      'Một khối đen như than mọc trên cây bạch dương trong các cánh rừng lạnh phương bắc, được nấu thành trà trong y học dân gian Nga và Bắc Âu. Được quảng cáo rầm rộ, kiểm chứng ít ỏi, và có nguy cơ khi dùng lượng lớn.',
    partsUsed: ['Khối nấm không sinh bào tử'],
    medicinalUses: [
      {
        use: 'Trà làm thuốc bổ nói chung',
        preparation: 'Miếng nấm đun nhỏ lửa, thỉnh thoảng uống một tách',
      },
      {
        use: 'Dùng khi viêm dạ dày và các chứng khó chịu ở dạ dày, theo y học dân gian Nga',
        preparation: 'Trà',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Axit betulinic',
        group: 'Triterpen',
        foundIn: 'Lớp vỏ ngoài, hấp thu từ vỏ cây bạch dương',
        effect: 'Chống khối u và chống viêm trong nghiên cứu ở phòng thí nghiệm.',
      },
      {
        name: 'Inotodiol',
        group: 'Triterpenoid khung lanostan',
        foundIn: 'Phần bên trong khối nấm',
        effect: 'Chỉ có ở chaga. Chống dị ứng và chống viêm trong nghiên cứu trên động vật.',
      },
      {
        name: 'Melanin',
        group: 'Sắc tố',
        foundIn: 'Lớp vỏ đen bên ngoài',
        effect: 'Chống oxy hóa mạnh trong thử nghiệm ở phòng thí nghiệm.',
      },
      {
        name: 'Axit oxalic',
        group: 'Axit hữu cơ',
        foundIn: 'Toàn bộ khối nấm',
        effect: 'Chaga có hàm lượng oxalat cực kỳ cao. Dùng nhiều hằng ngày đã gây suy thận.',
      },
    ],
    range: {
      native:
        'Quanh vùng cực bắc: Bắc Âu, Nga, bán đảo Triều Tiên, miền bắc Nhật Bản, Canada và miền bắc Hoa Kỳ.',
      habitat: 'Cây bạch dương còn sống trong rừng lạnh. Hiếm khi mọc trên cây tống quán sủ hoặc dẻ gai.',
      harvest: 'Mùa đông, khi cây ngủ nghỉ. Chỉ lấy một phần khối nấm.',
    },
    identification: [
      'Một khối đen, nứt nẻ như than cháy dở, trồi ra từ thân cây bạch dương',
      'Bên trong màu nâu cam gỉ sắt, xốp như bần',
      'Cứng, không có lỗ hay phiến nấm',
    ],
    lookalikes: [
      {
        name: 'Bướu cây bạch dương',
        tell: 'Một chỗ phình hóa gỗ có vỏ cây bao ngoài. Bên trong là gỗ, không phải lớp bần màu cam.',
      },
    ],
    safety: {
      avoidIf: [
        'Bệnh thận hoặc tiền sử sỏi thận',
        'Dùng hằng ngày trong thời gian dài',
        'Trước phẫu thuật',
      ],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc chống đông máu',
        'Có thể làm tăng tác dụng của thuốc trị tiểu đường',
      ],
      note: 'Mọc chậm và đang bị khai thác quá mức. Một khối nấm mất nhiều năm mới hình thành: hãy để lại ít nhất một phần ba và đừng bao giờ cắt phạm vào thân cây.',
    },
    buy: ['khô nguyên miếng', 'xay vụn', 'bột cao chiết'],
  },
  'shiitake': {
    commonNames: ['Nấm hương', 'Nấm đông cô', 'Shiitake'],
    summary:
      'Loài nấm được trồng nhiều thứ hai trên thế giới, đã được trồng trên khúc gỗ sồi ở Đông Á khoảng một nghìn năm. Trước hết là thực phẩm, sau mới là thuốc.',
    partsUsed: ['Mũ nấm', 'Cuống nấm, để nấu nước dùng'],
    medicinalUses: [
      {
        use: 'Ăn hằng ngày giúp cải thiện các chỉ số miễn dịch trong một thử nghiệm kéo dài bốn tuần. Glucan tinh chế của nấm, lentinan, được tiêm kèm hóa trị ở Nhật Bản.',
        preparation: 'Nấu chín, dùng làm thức ăn',
      },
      {
        use: 'Dùng khi cholesterol cao',
        preparation: 'Nấu chín, dùng làm thức ăn',
      },
    ],
    food: {
      parts: 'Mũ nấm. Cuống dai nhưng nấu nước dùng thì ngon.',
      notes: 'Nấu chín kỹ. Nấm hương khô có vị đậm đà hơn, và nước ngâm nấm dùng làm nước dùng.',
    },
    compounds: [
      {
        name: 'Lentinan',
        group: 'Beta-glucan',
        foundIn: 'Thành tế bào',
        effect:
          'Kích thích tế bào T và đại thực bào. Cũng là nguyên nhân gây phát ban do nấm hương khi ăn nấm sống.',
      },
      {
        name: 'Eritadenine',
        group: 'Alkaloid purin',
        foundIn: 'Mũ nấm',
        effect: 'Làm giảm cholesterol máu ở chuột bằng cách thay đổi cách gan xử lý chất béo.',
      },
      {
        name: 'Lenthionine',
        group: 'Hợp chất lưu huỳnh mạch vòng',
        foundIn: 'Mũ nấm khô',
        effect: 'Tạo mùi thơm đặc trưng. Làm chậm sự kết tập tiểu cầu trong thử nghiệm ở phòng thí nghiệm.',
      },
      {
        name: 'Ergosterol',
        group: 'Sterol',
        foundIn: 'Màng tế bào',
        effect: 'Chuyển thành vitamin D2 khi nấm được phơi nắng với mặt phiến ngửa lên.',
      },
    ],
    range: {
      native: 'Đông Á, trên cây đổ thuộc họ sồi dẻ. Được trồng khắp thế giới.',
      habitat:
        'Gỗ chết của cây shii, sồi, dẻ và dẻ gai trong rừng ấm, ẩm. Ở nơi khác thì mọc trên khúc gỗ nuôi trồng.',
      harvest: 'Ra từng đợt vào mùa xuân và mùa thu.',
    },
    identification: [
      'Mũ nấm màu nâu vàng đến nâu sẫm, 5 đến 12 cm, thường có vết nứt hoặc đốm nhạt màu',
      'Phiến nấm trắng và dấu bào tử màu trắng',
      'Cuống dai, nhiều xơ',
    ],
    lookalikes: [
      {
        name: 'Funeral bell',
        tell: 'Nhỏ hơn, có vòng trên cuống và bào tử màu nâu gỉ sắt. Có thể mọc trên cùng khúc gỗ.',
      },
    ],
    safety: {
      avoidIf: ['Nấm hương sống hoặc nấu chưa chín: có thể gây phát ban ngứa thành vệt như vết roi quất'],
      interactions: [],
    },
    buy: ['tươi', 'khô', 'meo giống chốt gỗ', 'phôi nấm'],
  },
  'maitake': {
    commonNames: ['Nấm maitake', 'Nấm khiêu vũ', 'Maitake'],
    summary:
      'Một cụm nấm xòe nhiều lớp như bông hoa ở gốc sồi già, có thể nặng vài ký. Được quý ở Nhật Bản như một món ăn, và được nghiên cứu về tác dụng lên miễn dịch và đường huyết.',
    partsUsed: ['Quả thể'],
    medicinalUses: [
      {
        use: 'Cao chiết hỗ trợ chức năng miễn dịch',
        preparation: 'Cao chiết “D-fraction” chuẩn hóa',
      },
      {
        use: 'Hỗ trợ kiểm soát đường huyết ở tiểu đường típ 2',
        preparation: 'Bột hoặc cao chiết, có theo dõi y tế',
      },
    ],
    food: {
      parts: 'Các tán nấm non',
      notes: 'Xé thành từng tán rồi nướng hoặc rán. Phần già thì dai nhưng nấu nước dùng ngon.',
    },
    compounds: [
      {
        name: 'D-fraction',
        group: 'Beta-glucan liên kết protein',
        foundIn: 'Quả thể',
        effect:
          'Hoạt hóa đại thực bào, tế bào T và tế bào diệt tự nhiên trong nghiên cứu ở phòng thí nghiệm và các nghiên cứu nhỏ trên người.',
      },
      {
        name: 'Ergothioneine',
        group: 'Axit amin',
        foundIn: 'Quả thể',
        effect: 'Chất chống oxy hóa mà cơ thể người không tự tạo được, chủ yếu lấy từ nấm.',
      },
      {
        name: 'Ergosterol',
        group: 'Sterol',
        foundIn: 'Màng tế bào',
        effect: 'Chuyển thành vitamin D2 dưới ánh nắng.',
      },
    ],
    range: {
      native: 'Rừng cây gỗ lá rộng ôn đới ở châu Âu, miền đông Bắc Mỹ, Trung Quốc và Nhật Bản.',
      habitat: 'Ở gốc sồi già, đôi khi ở gốc dẻ hoặc phong. Mọc lại ở cùng một cây trong nhiều năm.',
      harvest: 'Cuối hè đến mùa thu.',
    },
    identification: [
      'Một cụm lớn hình hoa thị gồm nhiều mũ nhỏ màu nâu xám, hình thìa, mọc ra từ một gốc phân nhánh',
      'Mặt lỗ màu trắng chạy dọc xuống cuống',
      'Ở gốc cây sồi, thường rộng 20 đến 50 cm',
    ],
    lookalikes: [
      {
        name: 'Giant polypore',
        tell: 'Các tán hình quạt to và dày hơn, chạm vào thì thâm đen.',
      },
    ],
    safety: {
      avoidIf: [],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc trị tiểu đường',
        'Có thể làm tăng tác dụng của thuốc hạ huyết áp',
        'Có thể ảnh hưởng đến warfarin',
      ],
    },
    buy: ['tươi', 'khô', 'cao chiết', 'phôi nấm'],
  },
  'scarlet-caterpillar-club': {
    commonNames: ['Đông trùng hạ thảo', 'Nhộng trùng thảo', 'Scarlet caterpillar club'],
    summary:
      'Một cây nấm nhỏ hình chùy màu cam, mọc ra từ nhộng bướm đêm vùi trong đất. Nay được nuôi trồng trên ngũ cốc làm lựa chọn thay thế vừa túi tiền cho đông trùng hạ thảo Tây Tạng hiếm có.',
    partsUsed: ['Quả thể'],
    medicinalUses: [
      {
        use: 'Cao chiết tăng sức bền và khả năng gắng sức khi vận động',
        preparation: 'Cao chiết hoặc bột, dùng hằng ngày trong vài tuần',
      },
      {
        use: 'Hỗ trợ chức năng miễn dịch',
        preparation: 'Cao chiết hoặc bột',
      },
      {
        use: 'Làm thuốc bổ phổi, theo y học cổ truyền Trung Quốc',
        preparation: 'Hầm trong canh',
      },
    ],
    food: {
      parts: 'Quả thể nuôi trồng',
      notes: 'Vị dịu và hơi ngọt. Dùng trong các món canh và nấu với gà trong ẩm thực Trung Quốc và Hàn Quốc.',
    },
    compounds: [
      {
        name: 'Cordycepin',
        group: 'Chất tương tự nucleosid',
        foundIn: 'Quả thể',
        effect:
          'Bắt chước adenosine và cản trở quá trình tổng hợp RNA. Chống viêm và chống khối u trong nghiên cứu ở phòng thí nghiệm. Ở loài này nhiều hơn hẳn so với loài Tây Tạng.',
      },
      {
        name: 'Adenosine',
        group: 'Nucleosid',
        foundIn: 'Quả thể',
        effect: 'Làm giãn mạch máu và tham gia vào chu trình năng lượng của tế bào.',
      },
      {
        name: 'D-Mannitol',
        group: 'Đường rượu',
        foundIn: 'Quả thể',
        effect: 'Từng được gọi là “axit cordycepic”. Lợi tiểu nhẹ.',
      },
    ],
    range: {
      native: 'Khắp Bắc bán cầu: châu Âu, châu Á và Bắc Mỹ.',
      habitat: 'Đồng cỏ, bãi cỏ nhiều rêu và bìa rừng, mọc ra từ nhộng bướm đêm vùi trong đất.',
      harvest: 'Cuối hè đến mùa thu. Mọi sản phẩm bán trên thị trường đều là nấm nuôi trồng.',
    },
    identification: [
      'Chùy màu cam tươi, cao 2 đến 5 cm, phần đầu có các nốt sần li ti',
      'Cuống nhạt màu hơn, nhẵn',
      'Đào cẩn thận: nấm dính vào một con nhộng bướm đêm vùi trong đất',
    ],
    lookalikes: [
      {
        name: 'Các loài nấm chùy màu cam',
        tell: 'Nhẵn, không có nốt sần, và không dính vào côn trùng.',
      },
    ],
    safety: {
      avoidIf: ['Bệnh tự miễn', 'Trước phẫu thuật'],
      interactions: [
        'Có thể làm tăng tác dụng của thuốc chống đông máu',
        'Có thể làm tăng tác dụng của thuốc trị tiểu đường',
        'Có thể làm giảm tác dụng của thuốc ức chế miễn dịch',
      ],
    },
    buy: ['khô', 'bột cao chiết', 'viên nang'],
  },
  'oyster-mushroom': {
    commonNames: ['Nấm sò', 'Nấm bào ngư', 'Oyster mushroom'],
    summary:
      'Những tầng nấm xám trên gỗ dẻ gai chết suốt các tháng lạnh, và là một trong những loài nấm dễ trồng tại nhà nhất. Nấm tạo ra một statin tự nhiên.',
    partsUsed: ['Mũ nấm'],
    medicinalUses: [
      {
        use: 'Ăn thường xuyên để giảm cholesterol',
        preparation: 'Nấu chín, dùng làm thức ăn',
      },
      {
        use: 'Glucan của nấm, pleuran, giúp giảm các đợt nhiễm trùng phổi, phế quản và họng tái phát',
        preparation: 'Thực phẩm bổ sung pleuran',
      },
    ],
    food: {
      parts: 'Mũ nấm',
      notes: 'Xào nhanh trên lửa lớn. Dễ trồng tại nhà trên rơm hoặc bã cà phê đã dùng.',
    },
    compounds: [
      {
        name: 'Lovastatin',
        group: 'Statin',
        foundIn: 'Mũ nấm và phiến nấm',
        effect: 'Cùng một phân tử với thuốc hạ cholesterol kê đơn, được nấm tạo ra với lượng nhỏ.',
      },
      {
        name: 'Pleuran',
        group: 'Beta-glucan',
        foundIn: 'Thành tế bào',
        effect: 'Điều hòa miễn dịch. Đã được thử nghiệm ở trẻ em và vận động viên dễ bị nhiễm trùng.',
      },
      {
        name: 'Ergothioneine',
        group: 'Axit amin',
        foundIn: 'Quả thể',
        effect: 'Chất chống oxy hóa mà cơ thể người không tự tạo được, chủ yếu lấy từ nấm.',
      },
    ],
    range: {
      native: 'Rừng ôn đới và cận nhiệt đới trên khắp thế giới.',
      habitat: 'Cây gỗ lá rộng đã chết hoặc đang chết, nhất là dẻ gai, mọc thành cụm nhiều tầng.',
      harvest: 'Mùa thu đến mùa xuân, thường sau những đợt sương giá đầu tiên.',
    },
    identification: [
      'Mũ nấm hình vỏ sò, màu xám đến nâu, 5 đến 20 cm, xếp chồng thành nhiều tầng',
      'Phiến nấm trắng chạy dọc xuống một cuống ngắn, lệch tâm, hoặc không có cuống',
      'Dấu bào tử màu trắng đến tím hoa cà nhạt',
    ],
    lookalikes: [
      {
        name: 'Nấm cánh thiên thần',
        tell: 'Mỏng và trắng tinh, mọc trên gỗ cây lá kim.',
      },
      {
        name: 'Jack-o’-lantern',
        tell: 'Màu cam, mọc thành búi dày từ gốc cây hoặc rễ vùi dưới đất.',
      },
    ],
    safety: {
      avoidIf: [],
      interactions: ['Ăn lượng lớn có thể làm tăng tác dụng của thuốc statin'],
    },
    buy: ['tươi', 'meo giống hạt', 'phôi nấm'],
  },
};
