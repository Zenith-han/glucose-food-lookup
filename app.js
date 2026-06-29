const DATA = [
  {
    category: "主食-米饭粥类",
    items: [
      { name: "白米饭（熟，常见米种）", gi: "中-高GI（波动大）", gl: "150 g；GL中-高", advice: "主食定量，优先半碗到一碗，别再叠加粥和点心" },
      { name: "糙米饭（熟）", gi: "中GI", gl: "150 g；GL中", advice: "可替代部分白米饭" },
      { name: "杂粮饭（米+豆+燕麦）", gi: "中GI", gl: "150 g；GL中", advice: "比纯白米饭更稳" },
      { name: "白粥（稀）", gi: "高GI", gl: "1小碗；GL高", advice: "不要单独当主食" },
      { name: "小米粥（稀）", gi: "中-高GI", gl: "1小碗；GL中-高", advice: "稠一点更好，配蛋白质一起吃" },
      { name: "燕麦粥（钢切/整粒）", gi: "中GI", gl: "1小碗；GL中", advice: "优先选整粒或钢切" },
      { name: "糯米饭", gi: "高GI", gl: "1小碗；GL高", advice: "少量" },
      { name: "粽子（糯米）", gi: "高GI", gl: "1个；GL高", advice: "只吃少量，不当正餐加量" },
      { name: "年糕/糍粑", gi: "高GI", gl: "1小块；GL高", advice: "少吃" },
      { name: "玉米饭/玉米渣饭", gi: "中GI", gl: "150 g；GL中", advice: "可替代部分白米饭" },
      { name: "玉米糁粥/玉米粥", gi: "中-高GI", gl: "1碗；GL中-高", advice: "稀的更容易升糖" },
      { name: "杂豆米饭（米饭+杂豆）", gi: "中-低GI", gl: "150 g；GL中", advice: "优先" },
      { name: "米饭团/寿司饭（少糖醋）", gi: "中-高GI", gl: "1小份；GL中-高", advice: "看总量，别再叠加甜饮" }
    ]
  },
  {
    category: "主食-杂粮薯类",
    items: [
      { name: "红薯（蒸/煮）", gi: "中GI", gl: "1小块；GL中", advice: "可替代部分主食" },
      { name: "烤红薯", gi: "高GI", gl: "1小块；GL高", advice: "少吃" },
      { name: "山药（蒸/煮）", gi: "中GI", gl: "1小段；GL中", advice: "按主食算" },
      { name: "芋头（蒸/煮）", gi: "中GI", gl: "1小块；GL中", advice: "按主食算" },
      { name: "南瓜（蒸/煮，老南瓜）", gi: "低-中GI", gl: "1小碗；GL低-中", advice: "仍要看总量" },
      { name: "土豆（煮）", gi: "中GI", gl: "1个中等；GL中", advice: "不要当菜无限吃" },
      { name: "土豆泥/土豆粉", gi: "高GI", gl: "1小份；GL高", advice: "少吃" },
      { name: "莲藕（煮）", gi: "低-中GI", gl: "1小份；GL低-中", advice: "仍要按主食看" },
      { name: "藕粉（无糖）", gi: "低-中GI", gl: "1碗；GL低-中", advice: "看是否加糖" },
      { name: "甜藕粉/加糖藕粉", gi: "高GI", gl: "1碗；GL高", advice: "少吃" },
      { name: "甜玉米（鲜/煮）", gi: "低-中GI", gl: "半根到1根；GL中", advice: "可替代部分主食" },
      { name: "糯玉米（蒸/煮）", gi: "中-高GI", gl: "半根到1根；GL中-高", advice: "按主食定量" },
      { name: "板栗（熟/烤）", gi: "中GI", gl: "5-8颗；GL中", advice: "少量" },
      { name: "熟杂豆（不加糖）", gi: "低GI", gl: "1小碗；GL低-中", advice: "优先" },
      { name: "魔芋/魔芋丝", gi: "GI不适用", gl: "GL可忽略", advice: "可作配菜" },
      { name: "莲子（蒸）", gi: "低-中GI", gl: "1小把；GL低-中", advice: "少量即可" }
    ]
  },
  {
    category: "主食-面食类",
    items: [
      { name: "白馒头/白面馒头", gi: "高GI", gl: "1个小馒头；GL高", advice: "少吃" },
      { name: "菜包/白面包子", gi: "中-高GI", gl: "1个；GL中-高", advice: "不建议一顿多个" },
      { name: "全麦馒头/杂粮馒头", gi: "中GI", gl: "1个；GL中", advice: "优先" },
      { name: "水饺（肉/菜肉，水煮）", gi: "低GI", gl: "约10个；GL低-中", advice: "比馒头更稳" },
      { name: "素饺子（水煮）", gi: "低GI", gl: "约10个；GL低-中", advice: "可选" },
      { name: "普通面条（偏筋道）", gi: "中GI", gl: "1小碗；GL中", advice: "别煮太软" },
      { name: "面条（煮软）", gi: "高GI", gl: "1小碗；GL高", advice: "少吃" },
      { name: "荞麦面/荞麦挂面", gi: "中GI", gl: "1小碗；GL中", advice: "看荞麦含量，越高越好" },
      { name: "米粉/河粉/米线", gi: "中-高GI", gl: "1小碗；GL中-高", advice: "少量" },
      { name: "粉丝（绿豆粉丝）", gi: "低GI", gl: "1小份；GL低-中", advice: "看酱料和总量" },
      { name: "肠粉/米粉卷", gi: "高GI", gl: "1份；GL高", advice: "少吃" },
      { name: "油条", gi: "高GI", gl: "1根；GL高", advice: "油炸高脂，尽量少" },
      { name: "烧饼/烙饼", gi: "中-高GI", gl: "1个；GL中-高", advice: "常含油多，控量" },
      { name: "方便面", gi: "高GI", gl: "1包；GL高", advice: "高油高钠，少吃" },
      { name: "全麦面包", gi: "中GI", gl: "2片；GL中", advice: "优先于白面包" }
    ]
  },
  {
    category: "坚果种子",
    items: [
      { name: "花生", gi: "低GI", gl: "1小把；GL低", advice: "低GI但高脂，少量" },
      { name: "杏仁", gi: "低GI", gl: "1小把；GL低", advice: "低GI但高脂，少量" },
      { name: "核桃", gi: "低GI", gl: "1小把；GL低", advice: "低GI但高脂，少量" },
      { name: "腰果", gi: "低GI", gl: "1小把；GL低", advice: "低GI但高脂，少量" },
      { name: "开心果", gi: "低GI", gl: "1小把；GL低", advice: "低GI但高脂，少量" },
      { name: "葵花籽", gi: "低GI", gl: "1小把；GL低", advice: "低GI但高脂，少量" },
      { name: "南瓜子", gi: "低GI", gl: "1小把；GL低", advice: "低GI但高脂，少量" },
      { name: "芝麻", gi: "低GI", gl: "1小勺；GL低", advice: "高脂，少量点缀" },
      { name: "亚麻籽/奇亚籽", gi: "低GI", gl: "1小勺；GL低", advice: "高脂，少量拌食" },
      { name: "瓜子", gi: "低GI", gl: "1小把；GL低", advice: "高脂，别一把接一把" }
    ]
  },
  {
    category: "奶类饮品",
    items: [
      { name: "白水", gi: "GI不适用", gl: "GL可忽略", advice: "优先" },
      { name: "无糖茶", gi: "GI不适用", gl: "GL可忽略", advice: "优先" },
      { name: "黑咖啡", gi: "GI不适用", gl: "GL可忽略", advice: "不加糖奶更好" },
      { name: "纯牛奶", gi: "低GI", gl: "1杯；GL低", advice: "可作早餐/加餐" },
      { name: "低脂牛奶", gi: "低GI", gl: "1杯；GL低", advice: "可作早餐/加餐" },
      { name: "无糖酸奶", gi: "低GI", gl: "1杯/1盒；GL低", advice: "优先原味" },
      { name: "含糖酸奶/风味酸奶", gi: "中GI", gl: "1杯/1盒；GL中", advice: "看含糖量" },
      { name: "鲜榨果汁（橙汁/苹果汁）", gi: "中GI", gl: "1小杯；GL中", advice: "不如吃整果" },
      { name: "含糖汽水/可乐", gi: "高GI", gl: "1罐；GL高", advice: "少喝" },
      { name: "奶茶（含糖）", gi: "高GI", gl: "1杯；GL高", advice: "少喝" },
      { name: "珍珠奶茶", gi: "高GI", gl: "1杯；GL高", advice: "尽量不喝" },
      { name: "运动饮料/能量饮料", gi: "中-高GI", gl: "1瓶；GL中-高", advice: "非运动场景不建议" }
    ]
  },
  {
    category: "水果",
    items: [
      { name: "苹果", gi: "低GI", gl: "1个中等；GL低", advice: "整果优先" },
      { name: "梨", gi: "低GI", gl: "1个中等；GL低", advice: "整果优先" },
      { name: "橙子/柑橘", gi: "低GI", gl: "1个；GL低", advice: "整果优先" },
      { name: "柚子/葡萄柚", gi: "低GI", gl: "1瓣/半个；GL低", advice: "整果优先，服药者先看相互作用" },
      { name: "猕猴桃", gi: "低GI", gl: "1-2个；GL低", advice: "优先" },
      { name: "草莓", gi: "低GI", gl: "1小碗；GL低", advice: "优先" },
      { name: "番石榴", gi: "低GI", gl: "1个小/半个；GL低", advice: "优先" },
      { name: "木瓜", gi: "低GI", gl: "1小碗；GL低", advice: "可少量" },
      { name: "桃子", gi: "低GI", gl: "1个；GL低", advice: "整果优先" },
      { name: "葡萄", gi: "中GI", gl: "一小把；GL中", advice: "不要一串接一串吃" },
      { name: "芒果", gi: "低-中GI", gl: "半个到1个小；GL中", advice: "少量" },
      { name: "香蕉（熟）", gi: "中GI", gl: "1根；GL中", advice: "半根到1根" },
      { name: "西瓜", gi: "中GI", gl: "1小块；GL中", advice: "少量，不要一大盘" },
      { name: "荔枝", gi: "中GI", gl: "5-8颗；GL中", advice: "少量" },
      { name: "柿子", gi: "中GI", gl: "1个小；GL中", advice: "不要和主食叠加" },
      { name: "红枣/干枣", gi: "中-高GI", gl: "少量；GL中-高", advice: "不要当零食一把吃" },
      { name: "葡萄干", gi: "中GI", gl: "1小把；GL中", advice: "少量" },
      { name: "哈密瓜/甜瓜", gi: "中GI", gl: "1小块；GL中", advice: "少量" }
    ]
  },
  {
    category: "蔬菜",
    items: [
      { name: "叶菜类（小白菜/菠菜/油麦菜）", gi: "GI不适用", gl: "GL可忽略", advice: "每餐优先" },
      { name: "西兰花/菜花", gi: "GI不适用", gl: "GL可忽略", advice: "多吃" },
      { name: "黄瓜", gi: "GI不适用", gl: "GL可忽略", advice: "可常吃" },
      { name: "番茄", gi: "GI不适用", gl: "GL可忽略", advice: "可常吃" },
      { name: "茄子", gi: "GI不适用", gl: "GL可忽略", advice: "少油" },
      { name: "苦瓜/冬瓜/丝瓜", gi: "GI不适用", gl: "GL可忽略", advice: "可常吃" },
      { name: "菌菇类（香菇/平菇/木耳）", gi: "GI不适用", gl: "GL可忽略", advice: "可常吃" },
      { name: "芹菜/青椒", gi: "GI不适用", gl: "GL可忽略", advice: "可常吃" },
      { name: "白萝卜", gi: "GI不适用", gl: "GL可忽略", advice: "可常吃" },
      { name: "胡萝卜（熟）", gi: "低GI", gl: "GL低", advice: "正常吃" },
      { name: "莴笋/生菜", gi: "GI不适用", gl: "GL可忽略", advice: "可常吃" },
      { name: "海带/紫菜", gi: "GI不适用", gl: "GL可忽略", advice: "可常吃" },
      { name: "洋葱", gi: "低GI", gl: "GL低", advice: "可作配菜" }
    ]
  },
  {
    category: "豆类豆制品",
    items: [
      { name: "黄豆（熟）", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "黑豆（熟）", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "绿豆（熟）", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "红小豆（熟）", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "鹰嘴豆（熟）", gi: "低GI", gl: "1小碗；GL低", advice: "优先" },
      { name: "扁豆（熟）", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "毛豆（熟）", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "豆腐", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "豆腐干", gi: "低GI", gl: "GL低", advice: "低GI但常高钠，控量" },
      { name: "腐竹（泡发）", gi: "低GI", gl: "GL低", advice: "低GI但脂肪高，少油控量" },
      { name: "无糖豆浆", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "甜豆浆/加糖豆浆", gi: "中GI", gl: "GL中", advice: "看配料表" },
      { name: "豆花（无糖）", gi: "低GI", gl: "GL低", advice: "优先" },
      { name: "豆皮/千张", gi: "低GI", gl: "GL低", advice: "少油少盐" }
    ]
  },
  {
    category: "零食点心",
    items: [
      { name: "苏打饼干/普通饼干", gi: "高GI", gl: "1小包；GL高", advice: "少吃" },
      { name: "全麦饼干", gi: "中GI", gl: "1小包；GL中", advice: "优先于普通饼干" },
      { name: "蛋糕", gi: "中-高GI", gl: "1小块；GL中-高", advice: "高糖高脂，少量" },
      { name: "蛋挞", gi: "中GI", gl: "1个；GL中", advice: "高糖高脂，少量" },
      { name: "月饼", gi: "中-高GI", gl: "1/4个；GL高", advice: "高糖高脂，只吃小块" },
      { name: "汤圆", gi: "高GI", gl: "3-5个；GL高", advice: "少量" },
      { name: "绿豆甜品（加糖）", gi: "中GI", gl: "1小碗；GL中", advice: "少糖更好" },
      { name: "红豆甜品（加糖）", gi: "高GI", gl: "1小碗；GL高", advice: "少量" },
      { name: "冰淇淋（含糖）", gi: "中GI", gl: "1小球；GL中", advice: "高糖高脂，少量" },
      { name: "原味爆米花", gi: "中GI", gl: "1小碗；GL中", advice: "别加糖加奶油" },
      { name: "米饼/仙贝", gi: "高GI", gl: "1小包；GL高", advice: "少吃" },
      { name: "黑巧克力（少糖）", gi: "低GI", gl: "1小块；GL低", advice: "低GI但高脂，看糖量" },
      { name: "蜂蜜", gi: "中GI", gl: "1小勺；GL低-中", advice: "尽量少加" },
      { name: "白砂糖/蔗糖", gi: "高GI", gl: "1小勺；GL高", advice: "能不加就不加" },
      { name: "果酱", gi: "中GI", gl: "1小勺；GL中", advice: "少量" },
      { name: "芝麻糊/藕粉冲调（加糖）", gi: "高GI", gl: "1碗；GL高", advice: "加糖且可能高脂，少吃" },
      { name: "麻花/油炸点心", gi: "高GI", gl: "1小根；GL高", advice: "油炸高脂，少吃" },
      { name: "糖果/葡萄糖片", gi: "高GI", gl: "少量；GL高", advice: "仅低血糖应急" }
    ]
  }
];

const state = {
  query: "",
  filter: "全部"
};

const results = document.querySelector("#results");
const searchInput = document.querySelector("#foodSearch");
const clearButton = document.querySelector("#clearSearch");
const filters = Array.from(document.querySelectorAll(".filter"));
const itemCount = document.querySelector("#itemCount");
const categoryCount = document.querySelector("#categoryCount");
const highCount = document.querySelector("#highCount");

function normalize(text) {
  return String(text || "").trim().toLowerCase();
}

function giTone(gi) {
  if (gi.includes("不适用")) return "na";
  if (gi.includes("高")) return "high";
  if (gi.includes("中")) return "mid";
  return "low";
}

function glTone(gl) {
  if (gl.includes("可忽略") || gl.includes("不适用")) return "na";
  if (gl.includes("高")) return "high";
  if (gl.includes("中")) return "mid";
  return "low";
}

function splitGl(value) {
  const text = String(value || "").trim();
  const parts = text.split("；");
  if (parts.length > 1) {
    return {
      portion: parts[0].trim(),
      glLevel: parts.slice(1).join("；").trim()
    };
  }
  return {
    portion: text.startsWith("GL") ? "常见食用量" : text,
    glLevel: text.startsWith("GL") ? text : ""
  };
}

function categoryMatches(category, item) {
  if (state.filter === "全部") return true;
  if (state.filter === "主食") return category.includes("主食") || item.name.includes("红薯") || item.name.includes("土豆") || item.name.includes("南瓜");
  if (state.filter === "饮品") return category.includes("饮品") || item.name.includes("豆浆");
  if (state.filter === "高GI") return item.gi.includes("高");
  return category.includes(state.filter);
}

function textMatches(item, category) {
  const query = normalize(state.query);
  if (!query) return true;
  return normalize([category, item.name, item.gi, item.gl, item.advice].join(" ")).includes(query);
}

function foodCard(item) {
  const tone = giTone(item.gi);
  const { portion, glLevel } = splitGl(item.gl);
  const glBadge = glLevel ? `<span class="badge gl-badge ${glTone(glLevel)}">${glLevel}</span>` : "";
  return `
    <article class="food-card">
      <div class="food-top">
        <h3 class="food-name">${item.name}</h3>
        <div class="food-badges" aria-label="GI和GL等级">
          <span class="badge gi-badge ${tone}">${item.gi}</span>
          ${glBadge}
        </div>
      </div>
      <div class="food-meta">
        <div class="meta-line"><b>份量</b><span>${portion}</span></div>
        <div class="meta-line"><b>建议</b><span>${item.advice}</span></div>
      </div>
    </article>
  `;
}

function render() {
  const visibleGroups = DATA.map((group) => {
    const items = group.items.filter((item) => categoryMatches(group.category, item) && textMatches(item, group.category));
    return { ...group, items };
  }).filter((group) => group.items.length > 0);

  const totalItems = visibleGroups.reduce((sum, group) => sum + group.items.length, 0);
  const totalHigh = visibleGroups.reduce((sum, group) => sum + group.items.filter((item) => item.gi.includes("高")).length, 0);

  itemCount.textContent = totalItems;
  categoryCount.textContent = visibleGroups.length;
  highCount.textContent = totalHigh;

  if (visibleGroups.length === 0) {
    results.innerHTML = `<div class="empty">没有找到对应食物。</div>`;
    return;
  }

  results.innerHTML = visibleGroups.map((group) => `
    <details class="category" ${state.query ? "open" : ""}>
      <summary>
        <span class="category-title">
          <b>${group.category}</b>
          <span>${group.items.length} 条</span>
        </span>
        <span class="chevron" aria-hidden="true"></span>
      </summary>
      <div class="items">
        ${group.items.map(foodCard).join("")}
      </div>
    </details>
  `).join("");
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

clearButton.addEventListener("click", () => {
  searchInput.value = "";
  state.query = "";
  searchInput.focus();
  render();
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    filters.forEach((item) => item.classList.toggle("is-active", item === button));
    render();
  });
});

render();
