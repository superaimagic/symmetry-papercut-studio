// 批量 AI 生成脚本：为每个百科条目生成高质量、差异化的 SVG 剪纸路径
// 用法：node scripts/generate-encyclopedia.mjs

import https from "https";

const API_KEY = process.env.DASHSCOPE_API_KEY || "sk-dc2acbe1c80e4bf79f41c4808a2ac019";
const MODEL = "qwen3.6-plus";

// 每个条目的专属提示词——强调独特视觉特征
const ENTRIES = [
  {
    id: "phoenix",
    name: "凤凰",
    visualPrompt: `Design a Chinese paper-cut of a PHOENIX (凤凰). 
KEY VISUAL FEATURES: Long flowing S-curved neck, elaborate crown feathers (3-5 plumes fanning upward), magnificent tail with 3 long curling feather trails spiraling downward like ribbons. The body should be slender and elegant, wings partially spread showing layered feather details. Include crescent moon cuts (月牙纹) on the wing feathers and sawtooth cuts (锯齿纹) on the tail tips.
The overall silhouette must be TALL and S-shaped, NOT a generic bird shape.`,
    symmetry: "vertical"
  },
  {
    id: "magpie",
    name: "喜鹊",
    visualPrompt: `Design a Chinese paper-cut of a MAGPIE (喜鹊).
KEY VISUAL FEATURES: Round plump body, SHORT upward-tilted tail (not long), distinctive black-and-white pattern shown through cutout areas. The head is round with a short thick beak. Wings are compact and close to the body. The tail fans out slightly upward. Include crescent moon cuts (月牙纹) on the wing to show the white shoulder patch.
The overall silhouette must be COMPACT and PLUMP, like a perched bird, NOT a flying bird.`,
    symmetry: "vertical"
  },
  {
    id: "crane",
    name: "仙鹤",
    visualPrompt: `Design a Chinese paper-cut of a RED-CRESTED CRANE (仙鹤).
KEY VISUAL FEATURES: EXTREMELY long thin neck (占整体高度1/3), small head with a red丹顶 (crown), wings spread WIDE upward in a soaring pose with wing tips pointing UP. Long straight legs trailing behind. The body is small relative to the neck and wings. Include flowing cloud patterns (祥云纹) near the wing tips.
The overall silhouette must be TALL with a very long neck and wide upstretched wings, completely different from other birds.`,
    symmetry: "vertical"
  },
  {
    id: "swallow",
    name: "燕子",
    visualPrompt: `Design a Chinese paper-cut of a SWALLOW (燕子).
KEY VISUAL FEATURES: Streamlined small body, DISTINCTIVE FORKED SCISSOR TAIL (two long thin feathers splitting apart like scissors), swept-back pointed wings. The body is small and aerodynamic. The forked tail is the MOST recognizable feature - it must have two clearly separated long tail streamers. Include small crescent cuts on the throat area.
The overall silhouette must show the SIGNATURE FORKED TAIL clearly, making it instantly recognizable as a swallow.`,
    symmetry: "vertical"
  },
  {
    id: "mandarin-duck",
    name: "鸳鸯",
    visualPrompt: `Design a Chinese paper-cut of a MANDARIN DUCK (鸳鸯).
KEY VISUAL FEATURES: The male mandarin duck has a large SAIL-SHAPED FEATHER (银杏帆羽) on each side that stands up like a fan - this is the MOST distinctive feature. Also has a fan-shaped crest on the head. The body is round and plump, sitting low on water. Include lotus petal cuts (莲花瓣纹) on the sail feathers.
The overall silhouette must prominently show the LARGE UPRIGHT SAIL FEATHERS on the back, making it unmistakably a mandarin duck.`,
    symmetry: "vertical"
  },
  {
    id: "peacock",
    name: "孔雀",
    visualPrompt: `Design a Chinese paper-cut of a PEACOCK (孔雀) with tail FANNED OUT.
KEY VISUAL FEATURES: Small body at the BOTTOM, with a MASSIVE CIRCULAR FAN of tail feathers spreading upward and outward covering most of the design. The fan must have MULTIPLE EYESPOT patterns (眼斑) - concentric circles/ovals. The head is tiny with a small crown. The tail fan should be the dominant element, taking up 70% of the design.
The overall silhouette must be like a large CIRCULAR FAN with a small bird at the base.`,
    symmetry: "vertical"
  },
  {
    id: "dragon",
    name: "龙",
    visualPrompt: `Design a Chinese paper-cut of a CHINESE DRAGON (龙).
KEY VISUAL FEATURES: Long SINUOUS S-SHAPED body winding through the design, deer-like antlers (鹿角) on the head, flame-like mane (火焰鬃毛) flowing behind the head, FIVE-CLAWED paw, and a tail ending in a FLAMING PEARL (龙珠). The head is large with a protruding snout and bulging eyes. Include cloud patterns (祥云纹) around the body.
The overall silhouette must be a LONG WINDING S-SHAPE, completely different from any bird or animal.`,
    symmetry: "vertical"
  },
  {
    id: "butterfly",
    name: "蝴蝶",
    visualPrompt: `Design a Chinese paper-cut of a BUTTERFLY (蝴蝶).
KEY VISUAL FEATURES: TWO LARGE WINGS taking up most of the design area, with the upper wings being MUCH LARGER than the lower wings. Curled antennae with small balls at the tips. A very thin narrow body between the wings. The wings must have interior decorative cutouts: crescent moon patterns (月牙纹) on the upper wings, and sawtooth patterns (锯齿纹) along the wing edges. Include at least 2-3 circular eye-spot patterns on each upper wing.
The overall silhouette must be WIDE and HORIZONTAL with wings spread, NOT tall like a bird.`,
    symmetry: "vertical"
  },
  {
    id: "rabbit",
    name: "玉兔",
    visualPrompt: `Design a Chinese paper-cut of a JADE RABBIT (玉兔).
KEY VISUAL FEATURES: VERY LONG UPRIGHT EARS (占头部高度的2倍), round plump body in a CROUCHING/SITTING pose (蹲坐), large hind legs tucked under the body. The ears must be the tallest feature. Include a MORTAR AND PESTLE (捣药杵) in front of the rabbit - this is the jade rabbit's signature attribute. Small round eyes and a tiny nose.
The overall silhouette must show LONG EARS + CROUCHING POSE + MORTAR, making it unmistakably the jade rabbit.`,
    symmetry: "vertical"
  },
  {
    id: "tiger",
    name: "虎",
    visualPrompt: `Design a Chinese paper-cut of a TIGER (虎).
KEY VISUAL FEATURES: Round head with the Chinese character 王 (king) on the forehead, OPEN MOUTH showing teeth, STRIPED patterns (虎纹) as parallel curved cutout lines across the body. Muscular stocky body with thick legs. The stripes must be clearly visible as a distinctive pattern. Include a curling tail.
The overall silhouette must be STOCKY and POWERFUL with visible STRIPES and the 王 mark on the forehead.`,
    symmetry: "vertical"
  },
  {
    id: "deer",
    name: "鹿",
    visualPrompt: `Design a Chinese paper-cut of a DEER (鹿).
KEY VISUAL FEATURES: Multi-branched ANTLERS (鹿角) with 3-4 points on each side - this is the MOST distinctive feature. Long slender neck, graceful thin legs, spotted body with small circular cutouts (梅花斑). The antlers must be elaborate and branching. Include a small floral pattern between the antlers.
The overall silhouette must be TALL and GRACEFUL with elaborate BRANCHED ANTLERS as the dominant feature.`,
    symmetry: "vertical"
  },
  {
    id: "bat",
    name: "蝙蝠",
    visualPrompt: `Design a Chinese paper-cut of a BAT (蝙蝠).
KEY VISUAL FEATURES: WIDE SPREAD WINGS forming a semi-circular shape, with visible WING BONES (指骨) as radiating lines. Small rodent-like head with pointed ears. Hooked claws at the bottom. The wings must have scalloped/wavy edges. Include the Chinese character 福 (fortune) formed by the wing patterns - this is a classic paper-cut tradition.
The overall silhouette must be WIDE and ARC-SHAPED with spread wings, like an umbrella shape.`,
    symmetry: "vertical"
  },
  {
    id: "fish",
    name: "鲤鱼",
    visualPrompt: `Design a Chinese paper-cut of a CARP (鲤鱼).
KEY VISUAL FEATURES: Streamlined FISH body, FORKED TAIL fin, DORSAL FIN on top with serrated edge, PECTORAL FINS on the sides, TWO WHISKERS (鱼须) hanging from the mouth - this is the carp's signature feature. OVERLAPPING SCALE pattern (鱼鳞) shown as semicircular cutouts in rows. Include a wave pattern (水波纹) at the bottom.
The overall silhouette must be a HORIZONTAL FISH SHAPE with visible whiskers and scales, completely different from any bird.`,
    symmetry: "vertical"
  },
  {
    id: "peony",
    name: "牡丹",
    visualPrompt: `Design a Chinese paper-cut of a PEONY (牡丹).
KEY VISUAL FEATURES: LARGE ROUND BLOOM with many layered petals (重瓣), the outer petals are WIDE and ROUNDED with SERRATED/JAGGED edges (锯齿瓣缘). The flower should be FULL and LUSH, occupying most of the design. Include a prominent pistil center with radiating lines. Below: compound leaves (复叶) with multiple leaflets on a single stem.
The overall silhouette must be a LARGE ROUND FULL FLOWER with jagged petal edges - the king of flowers.`,
    symmetry: "vertical"
  },
  {
    id: "lotus",
    name: "莲花",
    visualPrompt: `Design a Chinese paper-cut of a LOTUS (莲花).
KEY VISUAL FEATURES: TALL ELEGANT FLOWER on a long stem, petals are POINTED and UPWARD-CURVING (not round like peony). A SEED POD (莲蓬) visible in the center with small circular seed holes. Below the flower: a LARGE ROUND LOTUS LEAF with radiating vein lines. Include RIPPLE PATTERNS (水波纹) at the very bottom.
The overall silhouette must be TALL and ELEGANT with pointed petals and a visible seed pod - completely different from the round full peony.`,
    symmetry: "vertical"
  },
  {
    id: "plum",
    name: "梅花",
    visualPrompt: `Design a Chinese paper-cut of PLUM BLOSSOMS (梅花) on a branch.
KEY VISUAL FEATURES: FIVE-PETALED flowers (each petal is ROUND and SEPARATE, not overlapping like peony), with visible STAMEN (花蕊) as thin lines radiating from the center. The flowers grow on a TWISTED GNALED BRANCH (虬曲枝干) with sharp angles and knots. Include 2-3 flowers at different stages: one full bloom, one bud. The branch is the structural backbone.
The overall silhouette must show FIVE-ROUND-PETAL flowers on a TWISTED BRANCH - distinctly different from other flowers.`,
    symmetry: "vertical"
  },
  {
    id: "bamboo",
    name: "竹",
    visualPrompt: `Design a Chinese paper-cut of BAMBOO (竹).
KEY VISUAL FEATURES: VERTICAL STRAIGHT POLES with visible NODES (竹节) as horizontal rings, CLUSTERS OF NARROW LEAVES (竹叶) radiating from each node in groups of 3-5. The leaves are LONG, THIN and POINTED. Include a YOUNG SHOOT (竹笋) at the base with overlapping scales. The poles should be perfectly straight and parallel.
The overall silhouette must be TALL and VERTICAL with straight poles and radiating leaf clusters - completely different from any flower.`,
    symmetry: "vertical"
  },
  {
    id: "chrysanthemum",
    name: "菊花",
    visualPrompt: `Design a Chinese paper-cut of a CHRYSANTHEMUM (菊花).
KEY VISUAL FEATURES: MANY THIN ELONGATED PETALS radiating outward from the center, each petal is NARROW and CURLS slightly at the tip. The petals should be VERY NUMEROUS (20+) and THIN, creating a spiky starburst effect. This is the MOST distinctive feature - thin curling petals, NOT round wide petals like peony. Include a small round center.
The overall silhouette must be a SPIKY STARBURST of thin curling petals - the opposite of the round full peony.`,
    symmetry: "vertical"
  },
  {
    id: "peach",
    name: "寿桃",
    visualPrompt: `Design a Chinese paper-cut of a LONGEVITY PEACH (寿桃).
KEY VISUAL FEATURES: HEART-SHAPED fruit with a pointed tip at the top (桃尖), a deep CLEFT/GROOVE running down the center. Include the Chinese character 寿 (longevity) carved into the fruit surface. Below: AUSPICIOUS CLOUDS (祥云) supporting the peach as a base. A small stem with leaves at the top.
The overall silhouette must be a HEART-SHAPED fruit with a pointed tip and center groove - unmistakably a peach.`,
    symmetry: "vertical"
  },
  {
    id: "pomegranate",
    name: "石榴",
    visualPrompt: `Design a Chinese paper-cut of a POMEGRANATE (石榴).
KEY VISUAL FEATURES: ROUND fruit with a CROWN-SHAPED CALYX (皇冠形花萼) at the top - this is the most recognizable feature. The fruit is SPLIT OPEN revealing SEEDS (籽粒) inside as small round circles. The calyx has 5-6 pointed segments. Include a small branch with leaves.
The overall silhouette must show the CROWN CALYX on top and SPLIT OPEN with seeds - unmistakably a pomegranate.`,
    symmetry: "vertical"
  },
  {
    id: "persimmon",
    name: "柿子",
    visualPrompt: `Design a Chinese paper-cut of PERSIMMONS (柿子).
KEY VISUAL FEATURES: FLAT ROUNDED fruit (not tall, but wide and squat), with a 4-PETAL CALYX on top. Show TWO fruits together (双柿) to represent 事事如意. Include a RUYI PATTERN (如意纹) connecting the two fruits. The fruits should be side by side with a shared stem.
The overall silhouette must show TWO FLAT ROUND fruits with 4-petal calyxes - the double persimmon design.`,
    symmetry: "vertical"
  },
  {
    id: "orchid",
    name: "兰花",
    visualPrompt: `Design a Chinese paper-cut of an ORCHID (兰花).
KEY VISUAL FEATURES: IRREGULAR petals - one large upper petal, two side petals, and a distinctive LIP PETAL (唇瓣) hanging below. The lip petal is the orchid's signature feature. Long graceful ELEGANT LEAVES sweeping outward in curves. The flower is DELICATE and ASYMMETRIC in nature (but will be mirrored for symmetry). Include thin stem.
The overall silhouette must be DELICATE with a visible LIP PETAL and sweeping leaves - the gentleman of flowers.`,
    symmetry: "vertical"
  }
];

function dashscopeRequest(body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const options = {
      hostname: "dashscope.aliyuncs.com",
      path: "/compatible-mode/v1/chat/completions",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Length": Buffer.byteLength(data),
      },
      timeout: 180000,
    };
    const req = https.request(options, (res) => {
      let responseBody = "";
      res.on("data", (chunk) => (responseBody += chunk));
      res.on("end", () => {
        try {
          const parsed = JSON.parse(responseBody);
          if (res.statusCode >= 400) {
            reject(new Error(parsed.error?.message || `HTTP ${res.statusCode}`));
          } else {
            resolve(parsed);
          }
        } catch (e) {
          reject(new Error(`Parse error: ${responseBody.substring(0, 200)}`));
        }
      });
    });
    req.on("error", (e) => reject(e));
    req.on("timeout", () => { req.destroy(); reject(new Error("Timeout")); });
    req.write(data);
    req.end();
  });
}

async function generateOne(entry) {
  const systemPrompt = `You are a master Chinese paper-cutting (剪纸) artist and SVG path expert.

CRITICAL DESIGN RULES:
1. Generate paths for the LEFT-HALF ONLY. Coordinate space: X: 0-200, Y: 0-400. Symmetry axis at X=200.
2. All paths must be CLOSED (start with M, end with Z).
3. Each path represents a distinct anatomical part of the subject.
4. Use traditional paper-cut textures: crescent cuts (月牙纹), sawtooth cuts (锯齿纹), cloud patterns (祥云纹).
5. The SILHOUETTE must be INSTANTLY RECOGNIZABLE as the specific subject.
6. Generate 6-12 paths - enough detail to capture the subject accurately.
7. DO NOT create generic shapes. Each subject has UNIQUE proportions and features.

Return ONLY valid JSON: { "title": "中文名", "description": "文化寓意描述", "halfPaths": [{ "d": "SVG path", "fillRule": "evenodd", "label": "部位名" }] }`;

  const userPrompt = `${entry.visualPrompt}

Subject: ${entry.name}
Symmetry: ${entry.symmetry}

IMPORTANT: The silhouette must be immediately recognizable. Focus on the KEY VISUAL FEATURES described above. Do NOT make a generic version.`;

  const body = {
    model: MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ],
    response_format: { type: "json_object" },
    enable_thinking: false,
  };

  const response = await dashscopeRequest(body);
  const content = response.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty response");
  
  const data = JSON.parse(content.trim());
  return data;
}

async function main() {
  console.log(`Generating SVG paths for ${ENTRIES.length} encyclopedia entries...\n`);
  
  const results = {};
  let success = 0;
  let failed = 0;

  for (const entry of ENTRIES) {
    console.log(`[${success + failed + 1}/${ENTRIES.length}] Generating: ${entry.name} (${entry.id})...`);
    
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const data = await generateOne(entry);
        
        // Validate paths
        const validPaths = (data.halfPaths || []).filter(p => p.d && p.d.trim().startsWith('M'));
        
        if (validPaths.length < 3) {
          console.log(`  Attempt ${attempt}: Only ${validPaths.length} valid paths, retrying...`);
          continue;
        }
        
        results[entry.id] = {
          ...entry,
          title: data.title || entry.name,
          description: data.description || "",
          halfPaths: validPaths
        };
        
        console.log(`  ✓ Success: ${validPaths.length} paths generated`);
        success++;
        break;
      } catch (err) {
        console.log(`  Attempt ${attempt} failed: ${err.message}`);
        if (attempt === 3) {
          console.log(`  ✗ FAILED after 3 attempts, skipping ${entry.name}`);
          failed++;
        }
      }
    }
    
    // Rate limit: wait 2s between requests
    await new Promise(r => setTimeout(r, 2000));
  }
  
  console.log(`\n=== Generation Complete: ${success} success, ${failed} failed ===\n`);
  
  // Output as JSON for processing
  const fs = await import('fs');
  fs.writeFileSync('scripts/encyclopedia-results.json', JSON.stringify(results, null, 2));
  console.log('Results saved to scripts/encyclopedia-results.json');
}

main().catch(console.error);
