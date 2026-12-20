let fs = require("fs");

function generate(foods) {
	let files = {};
	for (let namespace in foods) {
		for (let tier in foods[namespace]) {
			let file = files[tier] ?? (files[tier] = { "values": [] });
			for (let id of foods[namespace][tier].toSorted().map(i => namespace + ":" + i)) {
				if (namespace == "minecraft") {
					file.values.push(id);
				} else {
					file.values.push({ "required": false, "id": id });
				}
			}
		}
	}
	for (let tier in files) {
		let fileName = tier == "excluded" ? "excluded_food" : tier;
		fs.writeFile(`output/${fileName}.json`, JSON.stringify(files[tier], null, 4).replaceAll("    ", "\t"), "utf8", () => { });
	}
}

let foods = {
	"corn_delight": {
		"excluded": [
		],
		"fine_food": [
			"boiled_corn",
			"cornbread",
			"grilled_corn",
			"tortilla"
		],
		"decent_food": [
			"classic_corn_dog",
			"corn_dog",
			"corn_soup",
			"cornbread_stuffing",
			"creamed_corn",
			"creamy_corn_drink",
			"taco"
		],
		"great_food": [
			"nachos",
			"nachos_block"
		]
	},
	"create": {
		"excluded": [],
		"fine_food": [
			"bar_of_chocolate",
			"builders_tea",
			"honeyed_apple",
			"sweet_roll"
		],
		"decent_food": [
			"chocolate_glazed_berries"
		],
		"great_food": []
	},
	"croptopia": {
		"fine_food": [
			"corn_bread",
			"french_fries",
			"grilled_cheese",
			"leek_soup",
			"oatmeal",
			"roasted_asparagus",
			"scrambled_eggs",
			"steamed_broccoli",
			"steamed_green_beans",
			"steamed_rice"
		],
		"decent_food": [
			"beetroot_salad",
			"borscht",
			"caesar_salad",
			"carnitas",
			"chicken_and_dumplings",
			"chicken_and_rice",
			"cornish_pasty",
			"enchilada",
			"fish_and_chips",
			"pumpkin_soup",
			"quiche",
			"sushi"
		],
		"great_food": [
			"beef_stir_fry",
			"beef_wellington",
			"cashew_chicken",
			"croque_madame",
			"eggplant_parmesan",
			"goulash",
			"ratatouille",
			"shepherds_pie",
			"stuffed_artichoke",
			"stuffed_poblanos",
			"supreme_pizza",
			"tofu_and_dumplings"
		]
	},
	"culturaldelights": {
		"excluded": [],
		"fine_food": [
			"avocado_toast",
			"calamari_roll",
			"cooked_squid",
			"egg_roll",
			"pufferfish_roll",
			"rice_ball",
			"smoked_eggplant",
			"smoked_tomato",
			"smoked_white_eggplant",
			"tortilla",
			"tropical_roll"
		],
		"decent_food": [
			"beef_burrito",
			"chicken_roll",
			"chicken_roll_slice",
			"creamed_corn",
			"eggplant_burger",
			"elote",
			"empanada",
			"fish_taco",
			"fried_eggplant_pasta",
			"hearty_salad",
			"midori_roll",
			"midori_roll_slice",
			"mutton_sandwich"
		],
		"great_food": [
			"chicken_taco",
			"poached_eggplants",
			"spicy_curry"
		]
	},
	"delightful": {
		"excluded": [
		],
		"fine_food": [
			"cactus_steak",
			"cantaloupe_bread",
			"cooked_marshmallow_stick",
			"roasted_acorn"
		],
		"decent_food": [
			"cantaloupe_gummy",
			"cantaloupe_popsicle",
			"ender_nectar",
			"glow_jam_jar",
			"jam_jar",
			"matcha_gummy",
			"matcha_latte",
			"nut_butter_bottle",
			"rock_candy",
			"salmonberry_gummy",
			"salmonberry_pie",
			"salmonberry_pie_slice",
			"wrapped_cantaloupe"
		],
		"great_food": [
			"baklava",
			"baklava_slice",
			"berry_matcha_latte",
			"cactus_chili",
			"cactus_soup",
			"cheeseburger",
			"deluxe_cheeseburger",
			"field_salad",
			"matcha_ice_cream",
			"matcha_milkshake",
			"nut_butter_and_jam_sandwich",
			"salmonberry_ice_cream",
			"salmonberry_milkshake",
			"sinigang",
			"smore",
			"stuffed_cantaloupe",
			"stuffed_cantaloupe_block"
		]
	},
	"farmersdelight": {
		"excluded": [
			"dog_food"
		],
		"fine_food": [
			"apple_pie_slice",
			"bacon_sandwich",
			"barbecue_stick",
			"cabbage_rolls",
			"cake_slice",
			"chicken_sandwich",
			"chocolate_pie_slice",
			"cod_roll",
			"cooked_rice",
			"egg_sandwich",
			"ham",
			"honey_cookie",
			"melon_popsicle",
			"mixed_salad",
			"mutton_wrap",
			"nether_salad",
			"salmon_roll",
			"smoked_ham",
			"sweet_berry_cheesecake_slice",
			"sweet_berry_cookie",
			"tomato_sauce"
		],
		"decent_food": [
			"bacon_and_eggs",
			"beef_stew",
			"bone_broth",
			"dumplings",
			"fish_stew",
			"fruit_salad",
			"glow_berry_custard",
			"grilled_salmon",
			"hamburger",
			"kelp_roll",
			"kelp_roll_slice",
			"mushroom_rice",
			"ratatouille",
			"stuffed_potato",
			"vegetable_soup"
		],
		"great_food": [
			"baked_cod_stew",
			"chicken_soup",
			"fried_rice",
			"gleaming_salad",
			"honey_glazed_ham",
			"noodle_soup",
			"pasta_with_meatballs",
			"pasta_with_mutton_chop",
			"pumpkin_soup",
			"roast_chicken",
			"roasted_mutton_chops",
			"shepherds_pie",
			"squid_ink_pasta",
			"steak_and_potatoes",
			"stuffed_pumpkin",
			"vegetable_noodles"
		]
	},
	"farmersrespite": {
		"excluded": [],
		"fine_food": [
			"green_tea_cookie"
		],
		"decent_food": [
			"black_cod",
			"black_tea",
			"coffee",
			"coffee_cake",
			"coffee_cake_slice",
			"dandelion_tea",
			"gamblers_tea",
			"green_tea",
			"long_apple_cider",
			"long_black_tea",
			"long_coffee",
			"long_dandelion_tea",
			"long_gamblers_tea",
			"long_green_tea",
			"long_purulent_tea",
			"long_rose_hip_tea",
			"long_yellow_tea",
			"purulent_tea",
			"rose_hip_pie",
			"rose_hip_pie_slice",
			"rose_hip_tea",
			"strong_apple_cider",
			"strong_black_tea",
			"strong_coffee",
			"strong_gamblers_tea",
			"strong_green_tea",
			"strong_hot_cocoa",
			"strong_melon_juice",
			"strong_purulent_tea",
			"strong_rose_hip_tea",
			"strong_yellow_tea",
			"yellow_tea"
		],
		"great_food": [
			"blazing_chili",
			"tea_curry"
		]
	},
	"largemeals": {
		"excluded": [
		],
		"fine_food": [
			"cooked_mutton_rack"
		],
		"decent_food": [
			"cod_deluxe",
			"potato_soup",
			"red_soup",
			"rice_pudding",
			"sweet_berry_custard",
			"tomato_egg_soup"
		],
		"great_food": [
			"chicken_curry",
			"hearty_lunch",
			"mushroom_pot_pie",
			"mushroom_pot_pie_block",
			"omurice",
			"omurice_block",
			"pasta_with_mushroom_sauce",
			"pufferfish_broth",
			"roasted_mutton_rack",
			"roasted_mutton_rack_block"
		]
	},
	"moredelight": {
		"excluded": [],
		"fine_food": [
			"hamburger_with_egg",
			"omelette",
			"simple_hamburger",
			"toast",
			"toast_with_blueberries",
			"toast_with_chocolate",
			"toast_with_egg",
			"toast_with_glow_berries",
			"toast_with_honey",
			"toast_with_sweet_berries",
			"tomato_sandwich"
		],
		"decent_food": [
			"carrot_soup",
			"chicken_salad",
			"chicken_sandwich_with_egg_and_tomato",
			"cooked_rice_with_beef",
			"cooked_rice_with_chicken_cuts",
			"cooked_rice_with_porkchop",
			"diced_potatoes_with_beef",
			"diced_potatoes_with_chicken_cuts",
			"diced_potatoes_with_egg_and_tomato",
			"diced_potatoes_with_porkchop",
			"egg_with_bacon_sandwich",
			"mashed_potatoes",
			"porkchop_sandwich",
			"potato_salad",
			"steak_sandwich"
		],
		"great_food": [
			"creamy_pasta_with_chicken_cuts",
			"creamy_pasta_with_ham",
			"loaded_hamburger"
		]
	},
	"mynethersdelight": {
		"fine_food": [
			"hotdog"
		],
		"decent_food": [
			"bacon-wrapped_sausage_on_a_stick",
			"chilidog",
			"crimson_stroganoff",
			"egg_soup",
			"ghast_salad",
			"giant_takoyaki",
			"nether_burger",
			"plate_of_stuffed_hoglin",
			"plate_of_stuffed_hoglin_ham",
			"red_loin_on_a_stick",
			"sausage_and_potatoes",
			"scotch_eggs",
			"strider_stew",
			"strider_with_grilled_fungus",
			"twisted_ghasta"
		],
		"great_food": [
			"breakfast_sampler",
			"plate_of_stuffed_hoglin_snout"
		]
	},
	"nethersdelight": {
		"fine_food": [
			"nether_skewer"
		],
		"decent_food": [
			"grilled_strider",
			"plate_of_stuffed_hoglin_ham",
			"plate_of_stuffed_hoglin_roast",
			"strider_moss_stew"
		],
		"great_food": [
			"plate_of_stuffed_hoglin_snout"
		]
	},
	"pamhc2foodcore": {
		"fine_food": [
			"baconandeggsitem",
			"carrotbreaditem",
			"carrotsoupitem",
			"friedchickenitem",
			"pickledbeetsitem",
			"potatosoupitem",
			"pumpkinbreaditem"
		],
		"decent_food": [
			"applepieitem",
			"chickenpotpieitem",
			"fishandchipsitem",
			"macncheeseitem",
			"potroastitem",
			"stewitem"
		],
		"great_food": []
	},
	"pamhc2foodextended": {
		"fine_food": [
			"creamedcornitem",
			"creamofmushroomitem",
			"herbbutterparsnipsitem",
			"omeletitem",
			"roastedrootveggiemedleyitem"
		],
		"decent_food": [
			"bbqchickenpizzaitem",
			"beansandriceitem",
			"beefwellingtonitem",
			"eggsaladitem",
			"friedriceitem",
			"mushroomrisottoitem",
			"potatoandcheesepirogiitem",
			"vegetablesoupitem"
		],
		"great_food": [
			"avocadoburritoitem",
			"baconpancakesitem",
			"beetburgeritem",
			"chickenchowmeinitem",
			"chickengumboitem",
			"chickennoodlesoupitem",
			"eggsbenedictitem",
			"lasagnaitem",
			"padthaiitem",
			"stuffedchilipeppersitem",
			"teriyakichickenitem"
		]
	},
	"tconstruct": {
		"excluded": [],
		"fine_food": [
			"bacon",
			"cheese_ingot"
		],
		"decent_food": [
			"jeweled_apple"
		],
		"great_food": []
	},
	"thermal": {
		"excluded": [],
		"fine_food": [
			"cheese_wedge",
			"pbj_sandwich",
			"sushi_maki"
		],
		"decent_food": [
			"stuffed_pepper"
		],
		"great_food": [
			"hearty_stew",
			"spring_salad",
			"xp_stew"
		]
	},
	"tinkersdelight": {
		"excluded": [],
		"fine_food": [
			"cheesecake",
			"cheesecake_slice",
			"honey_pie",
			"honey_pie_slice"
		],
		"decent_food": [
			"crimson_broth",
			"ichor_salad",
			"tinkers_stew"
		],
		"great_food": [
			"jewel_fruit_salad"
		]
	},
	"veggiesdelight": {
		"excluded": [],
		"fine_food": [
			"baked_sweet_potato",
			"cauliflower_bread",
			"smoked_bellpepper"
		],
		"decent_food": [
			"beetroot_brownie",
			"beetroot_brownie_tray",
			"cacciatore",
			"carrot_cake",
			"carrot_cake_slice",
			"carrot_juice",
			"cauliflower_burger",
			"cauliflower_soup",
			"cesar_salad",
			"chicken_fajitas_wrap",
			"dandelion_and_eggs",
			"dandelion_juice",
			"fermented_garlic_honey",
			"fish_and_chips",
			"garlic_baked_cod",
			"garlic_bread",
			"garlic_stuffed_mushrooms",
			"mashed_potatoes",
			"mhadjeb",
			"potato_noodles",
			"shakshouka",
			"stuffed_bellpeppers",
			"sweet_potato_cupcake",
			"sweet_potato_mochi",
			"sweet_potato_pie",
			"sweet_potato_pie_slice",
			"whole_roasted_cauliflower"
		],
		"great_food": [
			"garlic_chicken_stew",
			"roasted_vegetables",
			"vegan_pizza",
			"vegan_pizza_slice"
		]
	}
};

generate(foods);

