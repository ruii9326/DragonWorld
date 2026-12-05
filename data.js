const wiki = {
  elements: [
    {
      id: "venom", label: "Độc", mark: "♧", color: "#79d5a4", biomeId: "VENOMOUS_CANOPY", biome: "Đại Ngàn Độc Chướng", base: "MANGROVE_SWAMP",
      terrain: "Rừng đước phát sáng và đầm bùn. Chạm nước ở Y ≤ 64 gây Poison.",
      sites: [["nest_canopy", "Tổ Rồng Tán Cây", false]],
      dragon: ["VENOM", "Độc Long", 160, "Phun mây độc và ăn mòn nhẹ độ bền giáp."],
      mobs: [["TOXIC_SPIDER", "Nhện Độc", 28, "Đòn đánh gây Poison."], ["TOXIC_LIZARD", "Thằn Lằn Độc", 28, "Đòn đánh gây Poison."]],
      hatch: "Bùn hoặc khối rêu (Mud / Moss Block).", egg: "venom_dragon_egg", scale: "venom_scale"
    },
    {
      id: "frost", label: "Băng", mark: "❄", color: "#90c8ff", biomeId: "CRYSTAL_SPIRE", biome: "Rừng Pha Lê", base: "ICE_SPIKES",
      terrain: "Những cột băng xanh, băng nén và cụm thạch anh tím vươn khỏi mặt đất.",
      sites: [["shrine_crystal", "Đền Thờ Băng Giá", true]],
      dragon: ["FROST", "Băng Long", 180, "Bắn tia băng gây Slowness IV."],
      mobs: [["ICE_SPIRIT", "Tinh Linh Băng", 28, "Đòn đánh làm chậm."], ["STORM_SPIRIT", "Tinh Linh Sét", 28, "Đòn đánh kèm hiệu ứng sét."]],
      hatch: "Băng xanh hoặc băng nén (Blue Ice / Packed Ice).", egg: "frost_dragon_egg", scale: "frost_scale"
    },
    {
      id: "fire", label: "Lửa", mark: "✷", color: "#ff9d73", biomeId: "ASH_PEAKS", biome: "Đỉnh Tro Tàn", base: "BASALT_DELTAS",
      terrain: "Núi đá bazan, sông dung nham và màn tro phủ trên đỉnh.",
      sites: [["nest_volcanic", "Tổ Rồng Núi Lửa", false], ["ancient_forge", "Lò Rèn Cổ Đại", true]],
      dragon: ["FIRE", "Hỏa Long", 240, "Bắn 4 cầu lửa, quật đuôi đẩy lùi và gọi 2–3 Tiểu Long Nhân khi máu dưới 30%."],
      mobs: [["DRAGONKIN", "Tiểu Long Nhân", 42, "Mặc đủ bộ Giáp Vảy Rồng Lửa."]],
      hatch: "Dung nham hoặc khối magma (Lava / Magma Block).", egg: "fire_dragon_egg", scale: "fire_scale"
    },
    {
      id: "bone", label: "Xương", mark: "✛", color: "#ead3a1", biomeId: "DRAGONBONE_GRAVEYARD", biome: "Thung Lũng Xương Rồng", base: "SOUL_SAND_VALLEY",
      terrain: "Cát linh hồn bao quanh những bộ hóa thạch rồng khổng lồ.",
      sites: [["catacomb_bone", "Hầm Mộ Long Tộc", false]],
      dragon: ["BONE", "Cốt Long", 210, "Phun tia Wither và triệu hồi Xác Sống Cổ Đại."],
      mobs: [["ANCIENT_UNDEAD", "Xác Sống Cổ Đại", 28, "Có thể được Cốt Long triệu hồi."]],
      hatch: "Khối xương hoặc cát linh hồn (Bone Block / Soul Sand).", egg: "bone_dragon_egg", scale: "bone_scale"
    },
    {
      id: "storm", label: "Gió / Sét", mark: "ϟ", color: "#8edee0", biomeId: "SKYWARD_ARCHIPELAGO", biome: "Quần Đảo Tầng Mây", base: "JAGGED_PEAKS",
      terrain: "Từ Y ≥ 156, đảo thạch anh và calcite treo giữa thác nước và luồng khí nâng.",
      sites: [["temple_wind", "Đền Thờ Gió", true]],
      dragon: ["STORM", "Lôi Long", 190, "Sét lan tối đa 4 mục tiêu, lao tốc độ cao và dùng lốc xoáy hất tung. Rơi vảy và trứng hệ Gió."],
      mobs: [["SKY_HUNTER", "Chim Săn Mồi", 28, "Săn mồi trên các đảo nổi."]],
      hatch: "Cột thu lôi, thạch anh tím, thạch anh hoặc đặt trên Y > 150.", egg: "wind_dragon_egg", scale: "wind_scale"
    },
    {
      id: "void", label: "Hư Không", mark: "☾", color: "#ce9eff", biomeId: "ABYSSAL_MIRE", biome: "Rừng Nấm Hư Không", base: "DEEP_DARK",
      terrain: "Sculk, hắc diện thạch và nấm phát sáng phủ kín vùng tối.",
      sites: [["ruin_void", "Phế Tích Cổng Cổ Đại", false]],
      dragon: ["VOID", "Ám Long", 230, "Dịch chuyển tức thời tầm ngắn và thả cầu trọng lực hút về tâm."],
      mobs: [["VOID_GUARD", "Vệ Binh Hư Không", 28, "Sinh vật bản địa của rừng nấm."]],
      hatch: "Sculk hoặc hắc diện thạch khóc (Crying Obsidian).", egg: "void_dragon_egg", scale: "void_scale"
    }
  ],
  recipes: [
    ["dragonbone_bow", "Cung Xương Rồng", "⌁", ["3 Xương Rồng Cổ", "2 Lông Cánh Gió"], "Mũi tên bay thẳng, bỏ qua trọng lực và có Pierce IV để xuyên mục tiêu. Tăng sát thương và gây Slowness II khi trúng."],
    ["dragonfang_greatsword", "Đại Kiếm Nanh Rồng", "⚔", ["3 Nanh Rồng", "2 Xương Rồng Cổ", "2 Vảy Rồng Lửa"], "Chuột phải để lao tới và chém sóng lửa. Hồi chiêu 3 giây."],
    ["windstrider_boots", "Giày Lướt Gió", "≋", ["1 Giày Vảy Rồng Gió", "3 Lông Cánh Gió"], "Nhảy lần hai khi đang trên không và miễn sát thương rơi."],
    ["voidblink_blade", "Kiếm Dịch Chuyển", "✦", ["2 Nanh Rồng", "3 Vảy Rồng Hư Không", "1 Mắt Hư Không"], "Chuột phải để dịch chuyển tối đa 10 khối theo hướng nhìn. Hồi chiêu 4 giây."],
    ["recall_stone", "Đá Hồi Thành", "◇", ["1 Mắt Hư Không", "1 Lông Cánh Gió"], "Chuột phải để về điểm hồi sinh. Giữ Sneak và chuột phải trong world_dragon để trở về Overworld. Hồi chiêu 10 giây."],
    ["dragon_god_armor", "Bộ Giáp Long Thần", "♜", ["1 Tim Rồng mỗi món", "6 mảnh giáp cùng vị trí từ 6 hệ"], "Cộng dồn kháng tính, giảm 15% sát thương từ rồng mỗi mảnh (tối đa 60%). Mang cả bộ để miễn sát thương rơi và giữ Sneak trên không để lướt có giới hạn.", "dragon_god_*"],
    ["dragon_king_key", "Chìa Khóa Long Vương", "✧", ["1 Tim Rồng", "1 vảy của mỗi hệ (6 hệ)"], "Dùng tại Đền Thờ để triệu hồi Long Vương."]
  ],
  loot: [
    ["Vảy Rồng", "100% vảy theo hệ", "65% mỗi hệ", "7% vảy theo hệ", "scale"],
    ["Trứng Rồng", "8% trứng theo hệ", "12% mỗi hệ", "—", "egg"],
    ["Xương Rồng Cổ", "35%", "80%", "20% hệ Xương", "ancient_dragonbone"],
    ["Nanh Rồng", "55%", "90%", "12%", "dragon_fang"],
    ["Tim Rồng", "18%", "100%", "—", "dragon_heart"],
    ["Lông Cánh Gió", "85% từ Lôi Long", "50%", "25% hệ Gió / Sét", "wing_feather"],
    ["Mắt Hư Không", "75% từ Ám Long", "50%", "12% hệ Hư Không", "void_eye"]
  ],
  commands: [
    ["tp", "/dw tp", "Đến điểm an toàn trong world_dragon hoặc quay về thế giới thường.", "dragonworld.portal"],
    ["summon", "/dw pet summon [số]", "Gọi rồng đã ấp. Dùng số thứ tự để chọn khi có nhiều rồng.", "dragonworld.portal"],
    ["store", "/dw pet store", "Thu hồi rồng đồng hành.", "dragonworld.portal"],
    ["give", "/dw give <player> <item_id> [amount]", "Cấp vật phẩm DragonWorld cho người chơi đang online. Dùng Tab để tìm ID.", "dragonworld.admin"],
    ["spawn", "/dw spawn <dragon_type>", "Gọi một rồng nguyên tố hoặc Long Vương tại vị trí bạn đứng.", "dragonworld.admin"],
    ["reload", "/dw reload", "Nạp lại config.yml và cập nhật chu kỳ kiểm tra ấp.", "dragonworld.admin"]
  ]
};
