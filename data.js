const wiki = {
  elements: [
    {
      id: "venom", label: "Độc", mark: "♧", color: "#79d5a4", biomeId: "VENOMOUS_CANOPY", biome: "Đại Ngàn Độc Chướng", base: "MANGROVE_SWAMP",
      terrain: "Tán rừng đước cổ thụ đan kín bầu trời, ánh đèn nấm rọi xuống đầm bùn âm u. Ai lội xuống vùng nước nông từ độ cao Y ≤ 64 sẽ lập tức thấm chướng khí và trúng độc (Poison).",
      sites: [["nest_canopy", "Tổ Rồng Tán Cây", false]],
      dragon: {
        id: "VENOM", name: "Độc Long", hp: 560, melee: 7, interval: "4 giây",
        summary: "Chúa tể tán rừng chuyên phun mây chướng khí bao phủ mặt đất, khiến kẻ địch trúng độc kéo dài và ăn mòn giáp trụ.",
        skills: [
          ["Mây Độc (bán kính 5 khối)", "4 đợt liên tiếp · Poison II (4.5s) + mòn 1 độ bền cả 4 món giáp"]
        ]
      },
      mobs: [
        ["TOXIC_SPIDER", "Nhện Độc", 28, "DMG gốc (CaveSpider)", "Ẩn mình dưới vòm lá rậm, mỗi cú cắn truyền nọc Poison I trong 3.5 giây."],
        ["TOXIC_LIZARD", "Thằn Lằn Độc", 28, "DMG gốc (Silverfish)", "Loài bò sát rình rập quanh bờ bùn lầy, gây Poison I trong 3.5 giây khi chạm trán."]
      ],
      hatch: "Đặt cạnh bùn lầy hoặc khối rêu ẩm (Mud / Moss Block) để hơi ẩm nuôi dưỡng mầm sống.",
      egg: "venom_dragon_egg", scale: "venom_scale"
    },
    {
      id: "frost", label: "Băng", mark: "❄", color: "#90c8ff", biomeId: "CRYSTAL_SPIRE", biome: "Rừng Pha Lê", base: "ICE_SPIKES",
      terrain: "Những trụ băng xanh vĩnh cửu vươn thẳng lên trời cao, xen lẫn đỉnh thạch anh tím lấp lánh dưới làn sương giá lạnh buốt.",
      sites: [["shrine_crystal", "Đền Thờ Băng Giá", true]],
      dragon: {
        id: "FROST", name: "Băng Long", hp: 630, melee: 7, interval: "4 giây",
        summary: "Từ giữa rừng trụ băng, Băng Long phóng tia hàn khí xuyên thẳng mục tiêu, làm tê liệt bước chân đối thủ.",
        skills: [
          ["Tia Hàn Băng (tầm 36 khối)", "5 DMG · Slowness IV trong 4.5 giây"]
        ]
      },
      mobs: [
        ["ICE_SPIRIT", "Tinh Linh Băng", 28, "DMG gốc (Stray)", "Linh thể sinh ra từ sương tuyết, đòn đánh/bắn trúng gây Slowness II trong 3 giây."],
        ["STORM_SPIRIT", "Tinh Linh Sét", 28, "DMG gốc (Breeze)", "Tia điện lang thang giữa cột pha lê, giáng hiệu ứng sét chói lòa mỗi khi trúng đòn."]
      ],
      hatch: "Đặt cạnh băng xanh hoặc băng nén (Blue Ice / Packed Ice) để giữ trọn hàn khí quanh vỏ trứng.",
      egg: "frost_dragon_egg", scale: "frost_scale"
    },
    {
      id: "fire", label: "Lửa", mark: "✷", color: "#ff9d73", biomeId: "ASH_PEAKS", biome: "Đỉnh Tro Tàn", base: "BASALT_DELTAS",
      terrain: "Dãy núi đá bazan đen kịt vây quanh những dòng sông dung nham nóng chảy, nơi tàn tro rực hồng bay mãi không dứt trong gió.",
      sites: [["nest_volcanic", "Tổ Rồng Núi Lửa", false], ["ancient_forge", "Lò Rèn Cổ Đại", true]],
      dragon: {
        id: "FIRE", name: "Hỏa Long", hp: 840, melee: 7, interval: "4 giây",
        summary: "Khạc liên hoàn cầu lửa, quật đuôi tạo sóng xung kích và gọi quân hộ giá khi máu xuống thấp.",
        skills: [
          ["Loạt Cầu Lửa", "4 cầu lửa liên tiếp (cách 0.25s, không phá block)"],
          ["Quật Đuôi (bán kính 11 khối)", "7 DMG · đẩy lùi mạnh và hất tung"],
          ["Hiệu Triệu (< 30% HP)", "Gọi 2–3 Tiểu Long Nhân (42 HP)"]
        ]
      },
      mobs: [
        ["DRAGONKIN", "Tiểu Long Nhân", 42, "DMG gốc (PiglinBrute)", "Cận vệ khoác trọn bộ Giáp Vảy Rồng Lửa, miễn nhiễm biến đổi và tuần tra quanh Lò Rèn."]
      ],
      hatch: "Đặt sát nguồn nhiệt dung nham hoặc khối magma (Lava / Magma Block) để đánh thức ngọn lửa bên trong.",
      egg: "fire_dragon_egg", scale: "fire_scale"
    },
    {
      id: "bone", label: "Xương", mark: "✛", color: "#ead3a1", biomeId: "DRAGONBONE_GRAVEYARD", biome: "Thung Lũng Xương Rồng", base: "SOUL_SAND_VALLEY",
      terrain: "Bình nguyên cát linh hồn mênh mang và tĩnh mịch, nơi những bộ hài cốt rồng cổ đại khổng lồ hóa thạch nhô lên giữa gió cát.",
      sites: [["catacomb_bone", "Hầm Mộ Long Tộc", false]],
      dragon: {
        id: "BONE", name: "Cốt Long", hp: 735, melee: 7, interval: "4 giây",
        summary: "Phả hơi thở héo mòn rút cạn sinh lực kẻ xâm nhập và gọi dậy đội quân xương từ lòng đất.",
        skills: [
          ["Tia Héo Mòn (tầm 36 khối)", "5 DMG · Wither II trong 4.5 giây"],
          ["Gọi Xác Sống", "Triệu hồi 2 Xác Sống Cổ Đại (tối đa 8 con/vùng)"]
        ]
      },
      mobs: [
        ["ANCIENT_UNDEAD", "Xác Sống Cổ Đại", 28, "DMG gốc (WitherSkeleton)", "Chiến binh sa ngã không cháy dưới nắng, thường trỗi dậy theo tiếng gầm của Cốt Long."]
      ],
      hatch: "Đặt cạnh khối xương hóa thạch hoặc cát linh hồn (Bone Block / Soul Sand) để dẫn truyền khí tức cổ xưa.",
      egg: "bone_dragon_egg", scale: "bone_scale"
    },
    {
      id: "storm", label: "Gió / Sét", mark: "ϟ", color: "#8edee0", biomeId: "SKYWARD_ARCHIPELAGO", biome: "Quần Đảo Tầng Mây", base: "JAGGED_PEAKS",
      terrain: "Từ độ cao Y ≥ 156, những hòn đảo đá trắng và thạch anh treo mình giữa tầng mây, nối nhau qua thác nước đổ xuống vực sâu và luồng khí nâng người bay vọt.",
      sites: [["temple_wind", "Đền Thờ Gió", true]],
      dragon: {
        id: "STORM", name: "Lôi Long", hp: 665, melee: 7, interval: "4 giây",
        summary: "Lao vun vút qua các đảo bay, phóng sét chuỗi giật lan và cuốn lốc xoáy hất tung kẻ địch. Rơi đồ hệ Gió.",
        skills: [
          ["Sét Chuỗi (4 mục tiêu · tầm 9 khối)", "7 → 6 → 5 → 4 DMG theo bước nhảy"],
          ["Lao Kích (bán kính 3.5 khối)", "6 DMG mỗi nhịp va chạm (3 nhịp)"],
          ["Lốc Xoáy (6 nhịp · bán kính 7 khối)", "Hút và hất tung lên trời · 5 DMG cuối đợt"]
        ]
      },
      mobs: [
        ["SKY_HUNTER", "Chim Săn Mồi", 28, "DMG gốc (Phantom)", "Không cháy ban ngày, lượn quanh các đảo đá tầng mây và lao bổ nhào từ trên cao."]
      ],
      hatch: "Đặt cạnh cột thu lôi, thạch anh tím, thạch anh hoặc ở độ cao Y > 150 nơi gió tầng mây hội tụ.",
      egg: "wind_dragon_egg", scale: "wind_scale"
    },
    {
      id: "void", label: "Hư Không", mark: "☾", color: "#ce9eff", biomeId: "ABYSSAL_MIRE", biome: "Rừng Nấm Hư Không", base: "DEEP_DARK",
      terrain: "Mặt đất phủ kín đá Sculk và hắc diện thạch u tịch, điểm xuyết những tán nấm khổng lồ tỏa ánh sáng xanh tím giữa màn sương đặc quánh.",
      sites: [["ruin_void", "Phế Tích Cổng Cổ Đại", false]],
      dragon: {
        id: "VOID", name: "Ám Long", hp: 805, melee: 7, interval: "4 giây",
        summary: "Thoắt ẩn thoắt hiện bằng dịch chuyển tầm ngắn, rồi thả cầu trọng lực kéo giật thợ săn về tâm xoáy.",
        skills: [
          ["Dịch Chuyển Hư Không", "Biến tới điểm cách mục tiêu 7 khối (+4 độ cao)"],
          ["Cầu Trọng Lực (6 nhịp · bán kính 7 khối)", "Kéo về tâm xoáy · 5 DMG ở nhịp cuối"]
        ]
      },
      mobs: [
        ["VOID_GUARD", "Vệ Binh Hư Không", 28, "DMG gốc (Enderman)", "Sinh vật canh gác phế tích cổng cổ giữa rừng nấm tối, lặng lẽ nhưng đầy nguy hiểm."]
      ],
      hatch: "Đặt cạnh đá Sculk hoặc hắc diện thạch khóc (Crying Obsidian) để hấp thụ dư chấn hư không.",
      egg: "void_dragon_egg", scale: "void_scale"
    }
  ],
  armorSets: [
    {
      id: "venom", label: "Giáp Vảy Rồng Độc", scaleName: "Vảy Rồng Độc", prefix: "venom_scale",
      bonus: "Đủ 2 mảnh trở lên sẽ miễn nhiễm hoàn toàn hiệu ứng và sát thương Độc (Poison), giúp bạn tự tin lội qua đầm lầy chướng khí. Mỗi mảnh giảm 10% sát thương từ rồng.",
      pieces: [
        ["helmet", "Mũ Vảy Rồng Độc", 5],
        ["chestplate", "Áo Vảy Rồng Độc", 8],
        ["leggings", "Quần Vảy Rồng Độc", 7],
        ["boots", "Giày Vảy Rồng Độc", 4]
      ]
    },
    {
      id: "frost", label: "Giáp Vảy Rồng Băng Bão", scaleName: "Vảy Rồng Băng Bão", prefix: "frost_scale",
      bonus: "Đủ 2 mảnh trở lên sẽ hóa giải hiệu ứng Chậm (Slowness) và miễn nhiễm Đóng băng (Freeze) trước tia hàn khí. Mỗi mảnh giảm 10% sát thương từ rồng.",
      pieces: [
        ["helmet", "Mũ Vảy Rồng Băng Bão", 5],
        ["chestplate", "Áo Vảy Rồng Băng Bão", 8],
        ["leggings", "Quần Vảy Rồng Băng Bão", 7],
        ["boots", "Giày Vảy Rồng Băng Bão", 4]
      ]
    },
    {
      id: "fire", label: "Giáp Vảy Rồng Lửa", scaleName: "Vảy Rồng Lửa", prefix: "fire_scale",
      bonus: "Đủ 2 mảnh trở lên sẽ ban Kháng Lửa (Fire Resistance), vô hiệu hóa sát thương lửa cháy, dung nham và khối magma. Mỗi mảnh giảm 10% sát thương từ rồng.",
      pieces: [
        ["helmet", "Mũ Vảy Rồng Lửa", 5],
        ["chestplate", "Áo Vảy Rồng Lửa", 8],
        ["leggings", "Quần Vảy Rồng Lửa", 7],
        ["boots", "Giày Vảy Rồng Lửa", 4]
      ]
    },
    {
      id: "bone", label: "Giáp Vảy Rồng Xương", scaleName: "Vảy Rồng Xương", prefix: "bone_scale",
      bonus: "Đủ 2 mảnh trở lên sẽ xóa bỏ và miễn nhiễm hiệu ứng Héo mòn (Wither) từ hơi thở Cốt Long. Mỗi mảnh giảm 10% sát thương từ rồng.",
      pieces: [
        ["helmet", "Mũ Vảy Rồng Xương", 5],
        ["chestplate", "Áo Vảy Rồng Xương", 8],
        ["leggings", "Quần Vảy Rồng Xương", 7],
        ["boots", "Giày Vảy Rồng Xương", 4]
      ]
    },
    {
      id: "storm", label: "Giáp Vảy Rồng Gió", scaleName: "Vảy Rồng Gió", prefix: "wind_scale",
      bonus: "Đủ 2 mảnh trở lên sẽ gia tăng tốc độ di chuyển (Speed); mỗi mảnh giảm 20% sát thương rơi từ đảo bay và giảm 10% sát thương từ rồng.",
      pieces: [
        ["helmet", "Mũ Vảy Rồng Gió", 5],
        ["chestplate", "Áo Vảy Rồng Gió", 8],
        ["leggings", "Quần Vảy Rồng Gió", 7],
        ["boots", "Giày Vảy Rồng Gió", 4]
      ]
    },
    {
      id: "void", label: "Giáp Vảy Rồng Hư Không", scaleName: "Vảy Rồng Hư Không", prefix: "void_scale",
      bonus: "Đủ 2 mảnh trở lên sẽ xua tan hiệu ứng Mù (Blindness) và Bóng tối (Darkness), giữ tầm nhìn sáng rõ giữa vực sâu. Mỗi mảnh giảm 10% sát thương từ rồng.",
      pieces: [
        ["helmet", "Mũ Vảy Rồng Hư Không", 5],
        ["chestplate", "Áo Vảy Rồng Hư Không", 8],
        ["leggings", "Quần Vảy Rồng Hư Không", 7],
        ["boots", "Giày Vảy Rồng Hư Không", 4]
      ]
    }
  ],
  dragonGodPieces: [
    ["dragon_god_helmet", "Mũ Long Thần", "♛", ["1 Tim Rồng", "1 Mũ Vảy Rồng Độc", "1 Mũ Vảy Rồng Băng Bão", "1 Mũ Vảy Rồng Lửa", "1 Mũ Vảy Rồng Xương", "1 Mũ Vảy Rồng Gió", "1 Mũ Vảy Rồng Hư Không"], "Quy tụ tinh hoa sáu dòng vảy trên đỉnh giáp trụ: giảm 15% sát thương từ rồng và góp phần kích hoạt kháng tính toàn nguyên tố."],
    ["dragon_god_chestplate", "Áo Long Thần", "♜", ["1 Tim Rồng", "1 Áo Vảy Rồng Độc", "1 Áo Vảy Rồng Băng Bão", "1 Áo Vảy Rồng Lửa", "1 Áo Vảy Rồng Xương", "1 Áo Vảy Rồng Gió", "1 Áo Vảy Rồng Hư Không"], "Tấm hộ tâm rèn cùng Tim Rồng cổ: giảm 15% sát thương từ rồng và là mảnh ghép cốt lõi để mở khóa khả năng lướt gió trên không."],
    ["dragon_god_leggings", "Quần Long Thần", "❖", ["1 Tim Rồng", "1 Quần Vảy Rồng Độc", "1 Quần Vảy Rồng Băng Bão", "1 Quần Vảy Rồng Lửa", "1 Quần Vảy Rồng Xương", "1 Quần Vảy Rồng Gió", "1 Quần Vảy Rồng Hư Không"], "Giảm 15% sát thương từ rồng; khi mặc cùng một mảnh Long Thần khác sẽ miễn nhiễm đồng thời Độc, Băng, Lửa, Héo mòn, Mù và Bóng tối."],
    ["dragon_god_boots", "Giày Long Thần", "≋", ["1 Tim Rồng", "1 Giày Vảy Rồng Độc", "1 Giày Vảy Rồng Băng Bão", "1 Giày Vảy Rồng Lửa", "1 Giày Vảy Rồng Xương", "1 Giày Vảy Rồng Gió", "1 Giày Vảy Rồng Hư Không"], "Hoàn thiện trọn bộ 4 món: giảm tối đa 60% sát thương rồng, tăng tốc, miễn sát thương rơi và giữ Sneak trên không để lướt tối đa 3 giây."]
  ],
  recipes: [
    ["dragonbone_bow", "Cung Xương Rồng", "⌁", ["3 Xương Rồng Cổ", "2 Lông Cánh Gió"], "Mỗi phát tên xé gió lao thẳng tắp không rơi quỹ đạo, mang xuyên giáp Pierce IV, gia tăng uy lực và làm chậm mục tiêu (Slowness II)."],
    ["dragonfang_greatsword", "Đại Kiếm Nanh Rồng", "⚔", ["3 Nanh Rồng", "2 Xương Rồng Cổ", "2 Vảy Rồng Lửa"], "Nhấp chuột phải để lướt mạnh về phía trước và chém ra làn sóng hỏa diễm thiêu đốt kẻ thù trên đường lướt (hồi chiêu 3 giây)."],
    ["windstrider_boots", "Giày Lướt Gió", "≋", ["1 Giày Vảy Rồng Gió", "3 Lông Cánh Gió"], "Nâng cấp từ Giày Vảy Rồng Gió, cho phép bật nhảy lần hai ngay giữa không trung và miễn nhiễm hoàn toàn sát thương rơi."],
    ["voidblink_blade", "Kiếm Dịch Chuyển", "✦", ["2 Nanh Rồng", "3 Vảy Rồng Hư Không", "1 Mắt Hư Không"], "Nhấp chuột phải để xé không gian, dịch chuyển tức thời tối đa 10 khối theo hướng nhìn (hồi chiêu 4 giây)."],
    ["recall_stone", "Đá Hồi Thành", "◇", ["1 Mắt Hư Không", "1 Lông Cánh Gió"], "Nhấp chuột phải để trở về điểm hồi sinh an toàn; giữ Sneak và nhấp chuột phải trong world_dragon để thoát về Overworld (hồi chiêu 10 giây)."],
    ["dragon_king_key", "Chìa Khóa Long Vương", "✧", ["1 Tim Rồng", "1 Vảy Rồng Độc", "1 Vảy Rồng Băng Bão", "1 Vảy Rồng Lửa", "1 Vảy Rồng Xương", "1 Vảy Rồng Gió", "1 Vảy Rồng Hư Không"], "Pháp khí tối mật dùng lên khối đá trong Đền Thờ Băng Giá hoặc Đền Thờ Gió để đánh thức Boss tối thượng Long Vương."]
  ],
  loot: [
    ["Vảy Rồng", "100% vảy đúng hệ", "65% cho mỗi hệ", "7% vảy đúng hệ", "scale"],
    ["Trứng Rồng", "8% trứng đúng hệ", "12% cho mỗi hệ", "-", "egg"],
    ["Xương Rồng Cổ", "35%", "80%", "20% (quái hệ Xương)", "ancient_dragonbone"],
    ["Nanh Rồng", "55%", "90%", "12%", "dragon_fang"],
    ["Tim Rồng", "18%", "100%", "-", "dragon_heart"],
    ["Lông Cánh Gió", "85% (Lôi Long)", "50%", "25% (Chim Săn Mồi)", "wing_feather"],
    ["Mắt Hư Không", "75% (Ám Long)", "50%", "12% (Vệ Binh Hư Không)", "void_eye"]
  ],
  commands: [
    ["tp", "/dw tp", "Dịch chuyển trực tiếp tới điểm đáp an toàn trong world_dragon, hoặc quay ngược về thế giới thường.", "dragonworld.portal"],
    ["summon", "/dw pet summon [số]", "Triệu hồi rồng đồng hành đã ấp nở. Truyền thêm số thứ tự nếu bạn sở hữu nhiều rồng.", "dragonworld.portal"],
    ["store", "/dw pet store", "Thu hồi rồng đồng hành đang theo sát để cất giữ an toàn.", "dragonworld.portal"],
    ["give", "/dw give <player> <item_id> [amount]", "Cấp nhanh vật phẩm DragonWorld cho người chơi đang trực tuyến; hỗ trợ Tab gợi ý ID.", "dragonworld.admin"],
    ["spawn", "/dw spawn <dragon_type>", "Triệu hồi tức thì một loài rồng nguyên tố hoặc Long Vương tại vị trí đứng.", "dragonworld.admin"],
    ["reload", "/dw reload", "Tải lại cấu hình config.yml và cập nhật ngay chu kỳ kiểm tra ấp trứng.", "dragonworld.admin"]
  ]
};
