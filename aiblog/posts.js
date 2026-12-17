// ============================================================
//  BLOG POSTS
//  To add a post, copy one block below, paste it at the TOP of
//  the list, and change the details. Newest posts go first.
//
//  title  – post heading
//  date   – "YYYY-MM-DD" (when the work was made)
//  credit – who made it, e.g. "Made by H.M." or "Mr. F"
//  text   – a sentence or two (optional)
//  image  – file name inside the images2 folder (optional)
//  video  – mp4 file name inside the videos folder (optional, used instead of image)
//  poster – still image shown before the video plays (images2 folder)
//  model  – AI model used, e.g. "Firefly" (shown as a tag at the bottom)
//  promptParts – optional labelled lines, e.g. Subject / Setting / Style
//  prompt – the exact prompt the student used
//  quote  – the student's own reflection (optional)
//  links  – buttons under the post (optional)
//  tags   – topics; clicking a tag shows only those posts
// ============================================================

const POSTS = [
  {
    title: "Dragon Attack in the Server Room",
    date: "2026-10-30",
    credit: "Made by J.T.",
    model: "Nano Banana 2",
    prompt: "The artwork is a vibrant, comic-style digital illustration depicting a terrifying purple dragon attacking IT workers inside a spooky, Halloween-themed SSIS production server room.",
    image: "blog_2026-10-30_jt_nanobanana2_server_dragon.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "AeroBloom",
    date: "2026-11-16",
    credit: "Made by C.H.",
    model: "Nano Banana 2",
    prompt: "S - Subject: The main focus is AeroBloom, a futuristic plant pot designed to grow healthy plants using moisture collected from the surrounding air.\n\nS - Setting: Place the product in a modern, minimalist apartment with large windows, natural sunlight, and a few other indoor plants. Show AeroBloom sitting on a wooden table in a bright and peaceful living space.\n\nI - Intricacies: The planter should have a sleek, rounded design with a transparent water collection chamber, small ventilation openings that absorb moisture from the air, and a glowing LED indicator showing the water collection process. Include a visible water level inside the chamber and a small digital screen displaying humidity levels and plant health. Use a combination of white, sage green, and silver with subtle glowing blue details to represent its advanced technology. The plant growing inside should look fresh, green, and healthy.\n\nS - Style: Use a photorealistic, high-end commercial product photography style. The image should look like an actual advertisement for a new futuristic technology product, with soft natural lighting, realistic materials, sharp details, and a clean composition. Make the product the clear focal point of the image.",
    details: [{"label": "Product Name", "value": "AeroBloom"}, {"label": "Description", "value": "AeroBloom is a smart planter that collects moisture from the air and converts it into water to automatically water plants. It allows people to grow healthy plants without needing to manually add water. It also includes a digital screen that displays humidity levels, water levels, and plant health."}, {"label": "Reflection", "value": "My prompt helped achieve my intended result by clearly describing the product's appearance, features, setting, and overall style. Including specific details such as the transparent water chamber, LED indicators, and digital screen helped make the product look realistic and futuristic. I also specified the colors and lighting to create a clean and modern appearance. Using all four parts of the SSIS Image Prompt Protocol helped Gemini understand my idea and turn it into a visual design that matched my expectations."}],
    image: "blog_2026-11-16_ch_nanobanana2_aerobloom.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "InvisiBrella",
    date: "2026-11-16",
    credit: "Made by S.C.",
    model: "Nano Banana 2",
    prompt: "Subject: Make a product image for an umbrella (product name: InvisiBrella) with a semi-transparent person clearly visible underneath it, showing the person's translucent body and clothing instead of making the person disappear completely.\n\nSetting: A rainy city street with the InvisiBrella user walking among other people carrying normal umbrellas. The other people can clearly see the umbrella user but do not seem to notice anything unusual.\n\nIntricacies: The umbrella and the person underneath it should both be translucent and partially see-through, like a faint glass or holographic silhouette. The person's head, arms, body, legs, and clothing must remain visibly recognizable through the transparency. The umbrella should not appear to float by itself. Show rain, wet streets, realistic reflections, and dramatic lighting.\n\nStyle: Make an image in the style of a realistic futuristic product advertisement, high-quality commercial photography, clean composition, realistic translucent effects.",
    details: [{"label": "Product Name", "value": "InvisiBrella"}, {"label": "Description", "value": "InvisiBrella is a futuristic umbrella that makes the person underneath its canopy transparent."}, {"label": "Reflection", "value": "When I first included the idea that the person should become invisible, the AI made both the person and the umbrella completely invisible. I changed the prompt to specifically ask for a semi-transparent person and umbrella instead. This made the person and umbrella remain visible while still showing the transparent effect I wanted."}],
    image: "blog_2026-11-16_sc_nanobanana2_invisibrella.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "HydroPod360",
    date: "2026-11-16",
    credit: "Made by M.L.",
    model: "Nano Banana 2",
    prompt: "A futuristic shower capsule made of transparent curved glass and silver metal, placed in a modern luxury bathroom with gray stone walls and white tiled floors. Inside the capsule, a woman in a dark green swimsuit stands with her eyes closed and arms crossed, surrounded by gentle water mist. The pod has glowing blue and green LED lights, a circular light ring at the top, and a digital touchscreen on the side to control the shower settings. Large windows bring in soft natural sunlight, creating a relaxing atmosphere. Realistic water droplets on the glass, detailed reflections, and a straight-on eye-level camera angle. Realistic, high quality commercial product photography with a clean, luxurious, and futuristic style.",
    details: [{"label": "Product Name", "value": "HydroPod360"}, {"label": "Description", "value": "A futuristic automated shower and drying system where you simply stand inside, and it fully washes, lathers, and dries your entire body in 3 minutes using precision water jets, bubble soap mist, and warm air technology without requiring any manual effort."}, {"label": "Reflection", "value": "My prompt helped create the image I wanted by clearly describing the shower capsule, its features, and the environment around it. I included details like the blue and green LED lights, water mist, and digital touchscreen to make the product look futuristic. I also described the modern bathroom, natural lighting, and photorealistic style to make the image look realistic and professional, like an actual product advertisement."}],
    image: "blog_2026-11-16_ml_nanobanana2_hydropod360.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "RainFold",
    date: "2026-11-16",
    credit: "Made by B.L.",
    model: "Nano Banana 2",
    prompt: "Subject: Create a product image for RainFold, a compact umbrella whose wet canopy retracts into a rigid carrying case built into its handle.\n\nSetting: A building entrance on a rainy day, with a wet sidewalk visible through the glass doors.\n\nIntricacies: Show one umbrella halfway retracted into a translucent smoke-gray cylinder, with the folded yellow canopy still visible at the top. Show small water droplets running down the inside of the cylinder into a clear collection cup at the base. Use a close three-quarter view with the entire product centered in the frame.\n\nStyle: Clean industrial design render with realistic materials, soft daylight, and a softly blurred background.",
    details: [{"label": "Product Name", "value": "RainFold"}, {"label": "Description", "value": "RainFold is an umbrella that retracts into its own bottle-sized handle, which doubles as a sealed carrying case. Water from the folded canopy drains through a perforated plate into a clear cup at the bottom. The cup unscrews so you can empty it before putting RainFold back in your bag."}, {"label": "Reflection", "value": "My first attempts produced a regular open umbrella with a curved handle, so I revised the prompt to describe RainFold as a bottle-sized cylinder in its packed state. I requested a cutaway and listed the parts from top to bottom so the image could show where the wet canopy folds away and how the water drains into the removable cup."}],
    image: "blog_2026-11-16_bl_nanobanana2_rainfold.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Glowpot",
    date: "2026-11-16",
    credit: "Made by T.P.",
    model: "Nano Banana 2",
    prompt: "Create a professional product photograph of Glowpot, a sleek, rounded white ceramic desk planter holding a small green succulent, with a green LED ring glowing around its base and a tiny water-level window on its side. The planter sits on a tidy wooden student desk next to an open laptop, a stack of notebooks, and a ceramic mug, with a window in the background showing warm late-afternoon sunlight. Shot from a direct angle at eye level, with a softly blurred background and warm yellow/orange lighting with gentle highlights on the ceramic. Clean, modern, minimalist advertisement style, sharp focus on the product, high resolution, 4K, commercial photography.",
    details: [{"label": "Product Name", "value": "Glowpot"}, {"label": "Description", "value": "The goal of this product is for you to be able to see what your plant needs through the flashing color of the LED light. If the pot is flashing green, this means that everything is good. Flashing yellow could mean that the water in the reservoir is low, and flashing blue could mean that the plant itself needs more light. This pot also waters the plant automatically through the water reservoir hidden in the base of the pot. The bar in front of the pot shows the amount of water that is left in the water reservoir."}, {"label": "Reflection", "value": "In my prompt, I was thorough with what I wanted the AI model to create. I had a very detailed explanation about every aspect of the image, and because I did, it is easier for the AI to interpret it and create a more accurate result. Having detailed phrases such as “create a professional product,” “softly blurred background,” etc. really enhanced the AI's ability to create an image that suits the idea of what I had in mind for the image that was generated."}],
    image: "blog_2026-11-16_tp_nanobanana2_glowpot.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Unlimited Marshmallow",
    date: "2026-11-16",
    credit: "Made by A.V.",
    model: "Nano Banana 2",
    prompt: "Create me an image of my invention. My invention is called the “Unlimited Marshmallow.” This machine is built like a popcorn machine, but instead of popcorn it makes marshmallows nonstop. It's located at a cinema where people buy their drinks and snacks. There is a big line of people waiting for their turn to get the “Unlimited Marshmallow.” The room is not too dark nor too bright, but the machine is colorful and stands out in the room. I want the angle to be from the front. Please make this image cartoony and not realistic.",
    details: [{"label": "Product Name", "value": "Unlimited Marshmallow"}, {"label": "Description", "value": "Unlimited Marshmallow is a sweet, vibrant and big snack machine that produces unlimited marshmallows at the cinema. This machine is built like a popcorn machine, but instead of popcorn it produces soft and fluffy marshmallows."}, {"label": "Reflection", "value": "My prompt was successful on the first try because I provided specific, thorough details. For example, by clearly describing the location and setting of the scene, the generator produced an image that matched my vision perfectly."}],
    image: "blog_2026-11-16_av_nanobanana2_unlimited_marshmallow.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "HeartHealer",
    date: "2026-11-16",
    credit: "Made by P.T.",
    model: "Nano Banana 2",
    prompt: "Generate a realistic render of a heartbreak therapy device called the HeartHealer resting on a wooden tabletop in a softly lit, cozy bedroom setting. The device is a matte white product with translucent glowing pink fibers along the edges. Clean layout, floating holographic screen showing calm heartbeat waveforms and status of emotion. The machine has a futuristic medical aesthetic, crisp studio lighting, highly detailed, photorealistic.",
    details: [{"label": "Product Name", "value": "HeartHealer"}, {"label": "Description", "value": "It is a device that is used to mend your heart after a heartbreak. It is effective in 99.9% of heartbreak cases, and it is projected to be widely accessible. Utilizing heartbeat frequency and real-time stress monitoring, it fixes the neural and physiological pathways triggered by severe emotional trauma and actively stabilizes emotions."}, {"label": "Reflection", "value": "By combining the specific material finish I wanted (matte white), glowing edge details (translucent pink fibers), the design components of the machine (floating holographic screen), and a “futuristic medical aesthetic,” the prompt guided the model to clearly achieve and generate a render that was accurate to my vision."}],
    image: "blog_2026-11-16_pt_nanobanana2_hearthealer.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Autocoffee",
    date: "2026-11-16",
    credit: "Made by L.Z.",
    model: "Nano Banana 2",
    prompt: "Generate an image of a self-serving coffee cup that drains and fills by itself. It is located in a busy cafe with warm lights and ambiance in the winter time with snow outside and people in warm clothing such as sweaters. The camera angle should just look like a third-person point of view with the coffee cup spinning in the air to clean itself above a tabletop and then another coffee cup already floating to a customer. The atmosphere should feel fairly like straight out of a fairy tale. The artistic style should be warm and semi-realistic.",
    details: [{"label": "Product Name", "value": "Autocoffee"}, {"label": "Description", "value": "My product is an automated machine for a magical cafe experience. The coffee cup is able to float into the hands of the customer, and it can self-clean and fill with automated machines that can auto-clean and detect when the coffee cup is there to fill it up with coffee. Once the customer finishes drinking, the coffee cup will automatically detect that itself and float back to the cleaning and making station, where it will spin to clean itself while the excess coffee or stains are collected with the spinning gear and cup as it spins."}, {"label": "Reflection", "value": "This prompt achieved the warmness and calmness I was trying to achieve in a warm cafe in the winter, as the coffee shines in that kind of background/environment. I think the AI also made some creative choices itself, decorating the cafe with Christmas lights to bring up the awareness and contrast to the outside I was looking for, and it was able to decorate the whole cafe with a cohesive style of lamps and lights that really bring the coffee and its magicalness to life. Overall, the person receiving the coffee is also really warm. I think the prompt of a fairytale-like situation made the situation and the image feel overall very supported and the coffee cup shine."}],
    image: "blog_2026-11-16_lz_nanobanana2_autocoffee.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Strange Cloak",
    date: "2026-11-16",
    credit: "Made by D.T.",
    model: "Nano Banana 2",
    prompt: "A realistic fantasy photograph of a dark red sorcerer's cloak with a high collar, similar to Dr. Strange's cloak, floating mid-air as if worn by an invisible person. The cloak is made of red velvet with detailed glowing gold embroidery along the edges. Parts of the red fabric are becoming see-through and transparent, bending light so you can see the background behind it. Glowing blue and gold energy ripples across the fabric. The setting is an old wizard room with stone arches, dusty bookshelves, and sunlight streaming through a large stained-glass window. Focused shot on the cloak with a softly blurred background.",
    details: [{"label": "Product Name", "value": "Strange Cloak"}, {"label": "Description", "value": "A magic cloak inspired by Dr. Strange's levitation cape. It has a high collar and can float and move on its own. When you turn it on, the fabric bends light rays around your body, making both you and the cloak completely invisible."}, {"label": "Reflection", "value": "Writing out the detailed prompt helped me get the exact image I wanted. By describing the background with stone walls and bookshelves, it made it really easy to see the cloak turning invisible because you can actually see the room through the fabric. Telling the AI to add glowing gold edges and blue magic energy showed the invisibility power in action, making the final picture look like a real movie scene instead of just making the cloak disappear completely."}],
    image: "blog_2026-11-16_dt_nanobanana2_strange_cloak.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "San Francisco Sunset Slugger",
    date: "2026-12-01",
    credit: "Made by C.K.",
    model: "Nano Banana 2",
    prompt: "Subject: Junghoo Lee (Baseball Player)\nSetting: The most critical element is the warm, saturated, and dramatic lighting. The phrase \"vibrant sunset of deep oranges, purples, and pinks\". He is positioned in a baseball stadium inspired by Oracle Park, with palm trees, stadium lighting, and the San Francisco Bay visible in the background under a dramatic, vibrant sunset of deep oranges, purples, and pinks.\nIntricacies: Junghoo Lee is standing confidently as a character. He has his recognizable sharp, handsome features, like strong eyebrows, expressive eyes, and a natural, slightly messy dark hairstyle, with a confident, slight smile. He is wearing an orange and black San Francisco baseball uniform with dirt and smudge marks on the pants, featuring the number \"51\" and \"San Francisco\" across the chest. He wears wristbands, a batting glove, and holds a worn wooden baseball bat resting over one shoulder while wearing a baseball glove on his other hand.\nStyle: The art style uses heavy ink outlines, stylized brushwork, and cinematic rim lighting from the setting sun, capturing a cinematic, hand-drawn look. A stylized, vintage-graffiti-style text reads \"SAN FRANCISCO\" at the bottom with decorative flourishes, consistent with the promotional art of an open-world crime thriller. The overall camera angle is a medium-full shot with a warm, saturated color palette.",
    quote: "The GTA style was successfully made by including key terms related to the style, genre and overall feel of the game. To make the image have a distinct GTA look, I included phrases such as “heavy ink outlines, stylized brushwork,” “cinematic rim lighting,” “vibrant sunset of deep oranges, purples, and pinks,” and “palm trees” to create the classic coastal setting.",
    image: "blog_2026-12-01_ck_nanobanana2_baseball.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "GPU Launch at Miami International",
    date: "2026-12-01",
    credit: "Made by J.P.",
    model: "Nano Banana 2",
    prompt: "<subject>Jensen Huang holding an RPG that launches a Graphics Card that resembles the B300. No text.</subject>\n<setting>Wilcox Field (FAA: KMIA), Miami, FL with a colorful, purplish pinkish dusk. No text.</setting>\n<intricacies>Preserve the <subject>'s leather jacket with stunning detail. It is the highlight of the image.</intricacies>\n<style>In the style of the most anticipated game from the devs behind Red Dead (90s Miami, semi-realistic rendered pop art / vector style with ray tracing, decent quality, but clearly video game)</style>",
    quote: "I made my image effectively by paraphrasing the words “Grand Theft Auto” by describing it as the “most anticipated game from the devs behind Red Dead.” I also provided the rough style (90s Miami) and feel (semi-realistic rendered pop art / vector style, clearly video game). The latter used very precise terminology that is very effective in conveying the GTA 6 art style.",
    image: "blog_2026-12-01_jp_nanobanana2_gpu_launcher.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Neon Miami Balcony",
    date: "2026-12-01",
    credit: "Made by D.T.",
    model: "Nano Banana 2",
    prompt: "I want a picture of a guy who looks just like Drake. He should be standing on a high balcony, leaning on the rail, looking cool. In the background is a big city like Miami, with lots of bright pink and blue neon lights. It should be evening time, just getting dark. He is wearing a shiny black jacket with gold OVO and 6 logos on it, ripped jeans, and a big gold chain with an owl. He's holding a lit cigarette. The picture needs to look really sharp and like a movie, with some grit and grain in the image, just like a modern, big-budget video game.",
    quote: "I used descriptive prompting to get the right look without saying GTA by shifting my focus to describing the exact lighting and feel of that specific city at that time of day. Using words like “neon lights,” “Miami,” and “just getting dark” sets the scene perfectly. I also asked for “grain” and “grit,” which are technical ways to describe that hyper-realistic, cinematic video game look without using the actual name of the copyrighted game.",
    image: "blog_2026-12-01_dt_nanobanana2_balcony.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Miami Sunset Video Game Portrait",
    date: "2026-12-01",
    credit: "Made by L.S.",
    model: "Nano Banana 2",
    prompt: "Create a stylish portrait of a young Korean woman based on my uploaded photo, preserving her recognizable facial features. Place her in a vibrant Miami-inspired coastal city at sunset, surrounded by palm trees, colorful art deco buildings, and luxury cars. Use warm golden lighting, dramatic shadows, and vivid pink, orange, and turquoise colors. Render the image in a semi-realistic digital painting style with crisp details, cinematic lighting, smooth textures, and the polished, colorful aesthetic of a modern open world crime action video game screen.",
    quote: "I used descriptive prompting by focusing on the visual characteristics of the artwork rather than directly naming the game. Phrases such as “vibrant Miami-inspired coastal city,” “colorful Art Deco buildings,” “palm trees,” “luxury cars,” and “vivid pink, orange, and turquoise colors” helped recreate the tropical, urban atmosphere. Additionally, “semi-realistic digital painting,” “cinematic lighting,” “crisp details,” and “polished, colorful aesthetic of a modern open world crime action video game” helped capture the recognizable artistic style.",
    image: "blog_2026-12-01_ls_nanobanana2_miami.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Impossible Image Challenge",
    date: "2026-11-26",
    credit: "Made by T.L.",
    model: "Nano Banana 2",
    prompt: "Make an image of a upside down skyscraper reflecting onto the window of another skyscraper and reflect it 5 more times. Invert the image and put 5 red circles around it. Draw an image of a boy doing a backflip and make his head made of abstract shapes. The boy doing the backflip is inverted, reflected, upside down, and black and white. Add 4 blue circles and 30 kangaroos made out of water and mud and glass and make it jump on the boy while the kangaroo has his limbs spread out and eating, jumping, smiling",
    image: "blog_2026-11-26_tl_nanobanana2_impossible.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Vampire Dragon Mascot",
    date: "2026-10-30",
    credit: "Made by C.H.",
    model: "Nano Banana 2",
    prompt: "Create a colorful, cartoon-style illustration of the SSIS blue dragon mascot dressed as a vampire for Halloween, standing in front of the SSIS school building at night, surrounded by glowing jack-o-lanterns, floating ghosts, bats, and cobwebs, with spooky purple and orange lighting, a vibrant Halloween color scheme, a front-facing perspective, and a fun, slightly spooky 3D animated style.",
    image: "blog_2026-10-30_ch_nanobanana2_vampiredragon.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Dragon vs. the Potato Witches",
    date: "2026-10-30",
    credit: "Made by I.A.",
    model: "Nano Banana 2",
    prompt: "A whimsical, action-packed 3D animated scene on a high school campus under gloomy, overcast storm clouds. A swarm of funny, evil mutant potato witches with gnarled faces and tiny black witch hats fly frantically on wooden broomsticks. In the foreground, a cute, friendly blue dragon mascot wearing a school crest collar proudly defends the campus, breathing a bright stream of blue and gold fire. Mid-air, the fire hits the potato witches, transforming them into steaming baked potatoes topped with melting butter and chives. Playful expressions, dynamic cinematic composition, humorous tone, high detail.",
    image: "blog_2026-10-30_ia_nanobanana2_potatowitches.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Dragon Mascot Hands Out Halloween Candy",
    date: "2026-10-30",
    credit: "Made by A.V.",
    model: "Nano Banana 2",
    prompt: "Create me an image for Halloween that has a blue SSIS mascot dragon giving out candies to kids at night at a neighbourhood and the house is decorated with props.",
    image: "blog_2026-10-30_av_nanobanana2_candy.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Little Blue Dragon at the Haunted House",
    date: "2026-10-30",
    credit: "Made by T.P.",
    model: "Nano Banana 2",
    prompt: "Create a painting of a small blue dragon at an indoor haunted house hosted by an international school in Vietnam, with dark environment but red soft light around the haunted house with ghost decorations, showing the front view of the haunted house with the dragon in the middle trying to scare students, make it studio ghibli art style",
    image: "blog_2026-10-30_tp_nanobanana2_hauntedhouse.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Witch-Hat Dog by the Fireplace",
    date: "2026-10-30",
    credit: "Made by A.T.",
    model: "Nano Banana 2",
    prompt: "Generate a painting of a dog wearing a witch hat with soft lighting and a dark and cozy indoor setting. it should be a front view with a realistic style background",
    image: "blog_2026-10-30_at_nanobanana2_witchdog.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Creatures Lurking in the School Hallway",
    date: "2026-10-30",
    credit: "Made by S.C.",
    model: "Nano Banana 2",
    prompt: "A cinematic Halloween photo of several creepy Gollum creatures with pale skin, large glowing eyes, and ragged clothes lurking in the hallways, students are watching the gollums, and classrooms of SSIS international school in Ho Chi Minh City, with spooky purple and orange neon lighting, eerie fog, jack-o-lanterns, dark shadows, realistic school architecture, a dramatic low-angle perspective, and highly detailed horror-movie photography style.",
    image: "blog_2026-10-30_sc_nanobanana2_creatures.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Ghosts in the Dark Classroom",
    date: "2026-10-30",
    credit: "Made by H.C.",
    model: "Nano Banana 2",
    prompt: "a painting of a school, with white tables and there are ghosts all over inside the classroom, walking around while they are standing as the room is dark because the lights are turned off and at the back there is just windows, in 3d render animation style with macro style",
    image: "blog_2026-10-30_hc_nanobanana2_ghosts.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Halloween Dragon on the Soccer Field",
    date: "2026-10-30",
    credit: "Made by S.L.",
    model: "Nano Banana 2",
    prompt: "Create a digital painting of a cute dragon wearing a witch’s hat and an SSIS hoodie on the school’s soccer field at night, surrounded by glowing jack-o’-lanterns and floating ghosts, with soft moonlight, orange and purple colors, white school buildings in the background, and a front-facing, wide-angle composition in a playful 3D animated movie style.",
    image: "blog_2026-10-30_sl_nanobanana2_dragon.jpg",
    tags: ["Image Generation", "Gemini"]
  },
  {
    title: "Sea Otter Surfing a River of Bubble Tea",
    date: "2026-09-15",
    credit: "Made by S.L.",
    model: "Firefly Image 4",
    prompt: "A baby sea otter wearing colorful swimming goggles, surfing on a giant cookie through a sparkling river of bubble tea on an island made of candy and desserts, in the style of a 1990s Saturday morning cartoon",
    quote: "Adobe Firefly is commercially safe because its models are trained mainly on licensed Adobe Stock content and public domain works whose copyrights have expired. This reduces the risk of copyright infringement, making Firefly generated content safer to use in commercial projects.",
    image: "blog_2026-09-15_sl_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Mr. Farouq: #1 Hooper",
    date: "2026-11-18",
    credit: "Made by H.N.",
    model: "Opus 5.5",
    prompt: "claude, remember the higsfield video you made for me about the guy on the train? now i want you to make a video for my ap computer science teacher, his name is mr farouq, he is an amazing teacher and says a lot of jokes, hes also not that good at basketball but i want you to say hes really good and then make the same type of 3d video maybe with the huzz behind him while hes playing basketball, voiceover too, in english, 30 seconds, dad jokes.",
    video: "blog_2026-11-18_hn_opus.mp4",
    poster: "blog_2026-11-18_hn_opus_poster.jpg",
    tags: ["Video Generation", "Higgsfield AI", "Speko", "Claude"]
  },
  {
    title: "Post-Impressionist Desert Horizon",
    date: "2026-09-25",
    credit: "Made by J.A.",
    model: "Firefly Image 4",
    prompt: "create a painting of a man standing in a dessert, arms out towards the horizon, Generate an image in a Post-Impressionist style with thick impasto paint, kinetic swirling brushstrokes, and intense complementary colors like vibrant yellows and deep blues.",
    quote: "Commercially safe means that the images can be used without a copyright, meaning they are safe for companies to use to advertise",
    image: "blog_2026-09-25_ja_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "The Snail-Shell Staircase",
    date: "2026-09-24",
    credit: "Made by L.Z.",
    model: "Firefly Image 4",
    prompt: "Close-up macro of a snail whose shell is a spiral staircase, with a very small businessman climbing it, briefcase in hand. Shallow depth of field, morning dew, National Geographic lighting.",
    quote: "I think being commercially safe for image generation means there is no copyright image scraping, clean training data, and legal protection.",
    image: "blog_2026-09-24_lz_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Coastal Highway Cruise in a Teal Convertible",
    date: "2026-09-23",
    credit: "Made by P.T.",
    model: "Firefly Image 4",
    prompt: "Generate an image of a doll with brown hair and a pink dress driving a teal convertible down the coastal highway. Make the image in a realistic style.",
    quote: "Commercially safe models refer to AI systems that are safe for businesses to use without risking copyright infringement. I believe these models are trained with inputs that aren't copyright protected, making the outputs credit-free.",
    image: "blog_2026-09-23_pt_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Gold-Chain Shark Steps Up to Bat",
    date: "2026-09-22",
    credit: "Made by D.T.",
    model: "Firefly Image 4",
    prompt: "a muscular shark with a gold chain batting at a baseball game on a hot sunny day. the style is cartoon art",
    quote: "I think what Adobe Firefly means when they say that their models are commercially safe is that the AI model is built to be used in business and advertising without risking copyright infringement lawsuits or intellectual property violations with other communities of people.",
    image: "blog_2026-09-22_dt_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Polar Bear's Noodle Break on a Surfboard",
    date: "2026-09-21",
    credit: "Made by T.P.",
    model: "Firefly Image 4",
    prompt: "A small polar bear with a daisy flower hair clip. He is sitting on a surfboard eating instant noodles on a beach with lots of coral reefs and small colorful fishes swimming underneath on a sunny day during summer. The image in a style of cartoon drawings",
    quote: "It means because its AI are mainly trained on licensed content, not taking random content from the internet. So others can use the generative content without worrying about copyright",
    image: "blog_2026-09-21_tp_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Snow Leopard Above the Clouds",
    date: "2026-09-18",
    credit: "Made by T.N.",
    model: "Firefly Image 4",
    prompt: "A majestic snow leopard resting on a rocky mountain peak, surrounded by misty clouds, cinematic nature photography style with soft morning light and realistic details.",
    quote: "They designed Firefly so that businesses can use the generated content with a lower risk of accidentally infringing someone else’s copyright or intellectual property.",
    image: "blog_2026-09-18_tn_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Panda's Fast-Food Feast on the Tennis Court",
    date: "2026-09-17",
    credit: "Made by L.N.",
    model: "Firefly Image 4",
    prompt: "make me a fat panda eating fast food on a tennis court in a cartoon style",
    quote: "When Adobe Firefly says \"commercially safe\" it implies that the generated image is safe for using without a risk of copyright. The image generated doesn't rely on training inputs or create outputs based on other artists.",
    image: "blog_2026-09-17_ln_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Mountain Ravine on a Cloudy Day",
    date: "2026-09-16",
    credit: "Made by K.N.",
    model: "Firefly Image 4",
    prompt: "Subject: Mountain range with a ravine\nSetting: Day time, cloudy\nStyle: Realistic photo\nPrompt: Create me an image in the style of a realistic photo of a mountain clif with a ravine",
    quote: "Adobe Firefly refers to commercially safe as using pictures without the worry of copyrights.",
    image: "blog_2026-09-16_kn_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Comic-Style Student in New York City",
    date: "2026-09-15",
    credit: "Made by H.C.",
    model: "Firefly Image 4",
    prompt: "give me a comic style (uses bold lines, flat or halftone shading, and dynamic compositions to tell visual stories) drawing of a student walking around Newyork city. make the colors less colorful, mutual colors. make it less realistic looking drawing style.",
    quote: "When Adobe Firefly says \"commercially safe\" it means that I can use the picture without worrying about copyrights.",
    image: "blog_2026-09-15_hc_firefly.jpg",
    tags: ["Image Generation", "Adobe Firefly"]
  },
  {
    title: "Full STEAM: Teachable Machine",
    date: "2025-02-22",
    credit: "Mr. F",
    text: "Training an image classifier with Google's Teachable Machine. Try the class demo, or start a model of your own.",
    links: [
      { label: "Teachable Machine Demo", url: "https://teachablemachine.withgoogle.com/train/image/1nwvYY7rsFjJfLWMZmrPxIJGi3ErfvVw4" },
      { label: "Start Your Own", url: "https://teachablemachine.withgoogle.com/train/image" }
    ],
    tags: ["Teachable Machine", "Machine Learning"]
  },
  {
    title: "U11 Boys Basketball Tryout Flyer",
    date: "2025-01-22",
    credit: "Mr. F",
    text: "For the upcoming U11 Boys Basketball season, I made a tryout flyer using the image generation and editing tools we have been learning about. Made with DALL-E 3 and Canva.",
    image: "U11_Tryouts.png",
    tags: ["Image Generation", "ChatGPT", "DALL-E 3", "Canva"]
  }
];
