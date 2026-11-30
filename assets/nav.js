/* =========================================================================
 * cglyvip · 我的数字工作台 —— 数据与渲染
 *
 * 要加一个条目：往下面 CATEGORIES 里对应的 items 数组塞一个对象就行。
 * 字段：name / desc / url / tags / meta / note / links / kind
 *   links: [{ label, href, primary?, icon? }]
 * ========================================================================= */

(function () {
  'use strict';

  /* ---------------- 导航数据 ---------------- */
  const CATEGORIES = [
    {
      id: 'free',
      name: '公益 · 开源大模型',
      desc: '免费额度、开源自托管与社区公益模型入口。',
      items: [
        {
          name: '硅基流动 SiliconFlow',
          desc: '开源模型 API 聚合平台，提供多款免费与低价模型，兼容 OpenAI 接口。',
          url: 'https://siliconflow.cn/',
          tag: 'API',
          meta: ['siliconflow.cn', '免费额度']
        },
        {
          name: 'OpenRouter',
          desc: '一个入口调用多家模型，带免费模型路由，适合快速对比与试用。',
          url: 'https://openrouter.ai/',
          tag: 'API',
          meta: ['openrouter.ai', '免费模型']
        },
        {
          name: '魔搭 ModelScope',
          desc: '开源模型社区，支持在线体验、Notebook 与免费推理额度。',
          url: 'https://modelscope.cn/',
          tag: '社区',
          meta: ['modelscope.cn', '在线推理']
        },
        {
          name: 'Hugging Face',
          desc: '全球最大的开源模型与数据集社区，模型权重、Demo 与推理端点都在这里。',
          url: 'https://huggingface.co/',
          tag: '社区',
          meta: ['huggingface.co', '开源权重']
        },
        {
          name: 'Ollama',
          desc: '一条命令在本地跑开源大模型，适合离线与隐私场景。',
          url: 'https://ollama.com/',
          tag: '本地',
          meta: ['ollama.com', '自托管']
        },
        {
          name: 'linux.do',
          desc: '中文技术社区，常有公益模型、API 与邀请码分享，我的脚本也在这里。',
          url: 'https://linux.do/',
          tag: '社区',
          meta: ['linux.do', '公益分享']
        }
      ]
    },
    {
      id: 'ai',
      name: 'AI 工具',
      desc: '日常使用的通用大模型对话入口。',
      items: [
        {
          name: 'DeepSeek',
          desc: '深度求索的通用大模型对话入口，代码与推理表现稳定。',
          url: 'https://chat.deepseek.com/',
          tag: '官方',
          meta: ['deepseek.com', '对话']
        },
        {
          name: 'Claude',
          desc: 'Anthropic 的 Claude，长文本阅读、写作与代码理解都很顺手。',
          url: 'https://claude.ai/',
          tag: '官方',
          meta: ['anthropic.com', '对话']
        },
        {
          name: 'ChatGPT',
          desc: 'OpenAI 的 ChatGPT，通用问答、绘图与多模态能力齐全。',
          url: 'https://chatgpt.com/',
          tag: '官方',
          meta: ['openai.com', '对话']
        },
        {
          name: 'Gemini',
          desc: 'Google Gemini，与搜索和 Workspace 打通的多模态助手。',
          url: 'https://gemini.google.com/',
          tag: '官方',
          meta: ['google.com', '对话']
        }
      ]
    },
    {
      id: 'projects',
      name: '我的项目',
      desc: 'GitHub 上的公开与私有仓库，按最近更新排序。',
      items: [
        {
          name: 'CGPlay',
          desc: '私人项目，暂未公开介绍。',
          url: 'https://github.com/cglyvip/CGPlay',
          kind: 'private',
          tag: '私有',
          meta: ['JavaScript', '2026-11-29']
        },
        {
          name: 'deepseek-harness-auto-handoff',
          desc: 'DeepSeek Harness 多项目自动交接插件（私有）。',
          url: 'https://github.com/cglyvip/deepseek-harness-auto-handoff',
          kind: 'private',
          tag: '私有',
          meta: ['JavaScript', '2026-11-29']
        },
        {
          name: 'ShortVideoFactory',
          desc: 'AI 短视频混剪工厂。',
          url: 'https://github.com/cglyvip/ShortVideoFactory',
          kind: 'private',
          tag: '私有',
          meta: ['Python', '2026-11-29']
        },
        {
          name: 'dsh-harmony',
          desc: 'DeepSeek Harness 鸿蒙手机端：ArkTS / ArkUI，28 套皮肤，流式对话，会话全量管理。',
          url: 'https://github.com/cglyvip/dsh-harmony',
          kind: 'private',
          tag: '私有',
          meta: ['JavaScript', '2026-11-28']
        },
        {
          name: 'dsh-workspace',
          desc: 'DeepSeek Harness 跨端工作区：设计文档、商业规划、上架材料、工具脚本。',
          url: 'https://github.com/cglyvip/dsh-workspace',
          kind: 'private',
          tag: '私有',
          meta: ['JavaScript', '2026-11-28']
        },
        {
          name: 'dsh-phone',
          desc: 'DeepSeek Harness 手机端桥接插件：REST + WebSocket，六种公网通道，令牌鉴权 + 一次性配对码。',
          url: 'https://github.com/cglyvip/dsh-phone',
          kind: 'public',
          tag: '公开',
          meta: ['JavaScript', '2026-11-21']
        },
        {
          name: 'dsh-android',
          desc: 'DeepSeek Harness 安卓手机端（尚未开始）：Kotlin + Jetpack Compose + OkHttp WebSocket。',
          url: 'https://github.com/cglyvip/dsh-android',
          kind: 'private',
          tag: '私有',
          meta: ['TypeScript', '2026-11-20']
        },
        {
          name: 'cglyvip.github.io',
          desc: '本站源码：我的数字工作台，公益开源大模型与个人项目导航。',
          url: 'https://github.com/cglyvip/cglyvip.github.io',
          kind: 'public',
          tag: '公开',
          meta: ['JavaScript', '2026-11-16']
        },
        {
          name: 'dsh-auto-continue',
          desc: 'DeepSeek Harness 插件：模型请求失败自动注入「继续」并切换兜底模型，免手动干预。',
          url: 'https://github.com/cglyvip/dsh-auto-continue',
          kind: 'public',
          tag: '公开',
          meta: ['JavaScript', '2026-11-10']
        },
        {
          name: 'kbcut',
          desc: '使用 L 站大佬 GGgrok 的公益模型编写。',
          url: 'https://github.com/cglyvip/kbcut',
          kind: 'public',
          tag: '公开',
          meta: ['TypeScript', '2026-10-10', '★ 1']
        },
        {
          name: 'xingmu-ai',
          desc: '星幕 AI 影视搜索与发现应用。',
          url: 'https://github.com/cglyvip/xingmu-ai',
          kind: 'private',
          tag: '私有',
          meta: ['JavaScript', '2026-10-01']
        },
        {
          name: 'boplayer',
          desc: '私人项目，暂未公开介绍。',
          url: 'https://github.com/cglyvip/boplayer',
          kind: 'private',
          tag: '私有',
          meta: ['JavaScript', '2026-09-23']
        },
        {
          name: 'MMplay',
          desc: '私人项目，暂未公开介绍。',
          url: 'https://github.com/cglyvip/MMplay',
          kind: 'public',
          tag: '公开',
          meta: ['2026-03-22']
        }
      ]
    }
  ];

  /* ---------------- 小工具 ---------------- */
  function h(tag, props) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v == null || v === false) return;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k.indexOf('on') === 0) node.addEventListener(k.slice(2).toLowerCase(), v);
        else node.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(node, arguments[i]);
    return node;
  }

  /** 递归挂载子节点：数组会被展开，null / false 直接跳过 */
  function append(node, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) {
      kid.forEach(function (k) { append(node, k); });
      return;
    }
    node.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid);
  }

  var ICONS = {
    download: 'M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 19h16',
    link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19',
    code: 'M9 18l-6-6 6-6M15 6l6 6-6 6',
    ext: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5'
  };

  function icon(name) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', ICONS[name] || ICONS.link);
    svg.appendChild(p);
    return svg;
  }

  /** meta 统一成数组：既接受 ['a','b']，也接受 'a · b' */
  function metaParts(meta) {
    if (!meta) return [];
    return Array.isArray(meta) ? meta.slice() : String(meta).split(' · ');
  }

  /** 命中搜索：名称 / 描述 / 标签 / 元信息 */
  function matches(item, q) {
    if (!q) return true;
    var hay = [item.name, item.desc, item.tag]
      .concat(metaParts(item.meta), item.tags || [])
      .join(' ').toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }

  function card(item, index) {
    var c = h('article', { class: 'card' });
    c.style.setProperty('--i', String(index % 8));

    var title = item.name;
    var nameEl = item.url
      ? h('a', { href: item.url, target: '_blank', rel: 'noopener', text: title })
      : h('span', { text: title });

    c.appendChild(h('div', { class: 'card-top' },
      h('h3', { class: 'card-name' }, nameEl),
      item.tag ? h('span', { class: 'tag ' + (item.kind || ''), text: item.tag }) : null
    ));

    c.appendChild(item.desc
      ? h('p', { class: 'card-desc', text: item.desc })
      : h('p', { class: 'card-desc empty', text: '暂无简介' }));

    var parts = metaParts(item.meta);
    if (parts.length) {
      c.appendChild(h('div', { class: 'card-meta' },
        parts.map(function (t, i) {
          var cls = t.indexOf('★') === 0 ? 'st' : '';
          return [i ? h('span', { text: '·' }) : null, h('span', { class: cls, text: t })];
        })
      ));
    }

    if (item.note) c.appendChild(h('p', { class: 'card-desc', text: item.note }));

    var links = (item.links || []).slice();
    if (item.url && !links.length) {
      links.push({ label: '打开', href: item.url, icon: 'ext' });
    }
    if (links.length) {
      c.appendChild(h('div', { class: 'card-actions' },
        links.map(function (l) {
          return h('a', {
            class: 'btn' + (l.primary ? ' primary' : ''),
            href: l.href,
            target: '_blank',
            rel: 'noopener'
          }, icon(l.icon || 'ext'), h('span', { text: l.label }));
        })
      ));
    }
    return c;
  }

  /* ---------------- 渲染 ---------------- */
  var state = { cat: 'all', q: '' };
  var sectionsEl = document.getElementById('sections');
  var filtersEl = document.getElementById('filters');
  var countEl = document.getElementById('count');
  var emptyEl = document.getElementById('empty');
  var updatedEl = document.getElementById('updated');

  function visibleItems(cat) {
    return cat.items.filter(function (it) {
      return matches(it, state.q);
    });
  }

  function renderFilters() {
    filtersEl.textContent = '';
    var cats = [{ id: 'all', name: '全部' }].concat(CATEGORIES);
    cats.forEach(function (cat) {
      var n = cat.id === 'all'
        ? CATEGORIES.reduce(function (s, c) { return s + visibleItems(c).length; }, 0)
        : visibleItems(cat).length;
      var chip = h('button', {
        class: 'chip',
        type: 'button',
        'aria-selected': String(state.cat === cat.id),
        onclick: function () { state.cat = cat.id; render(); }
      }, h('span', { text: cat.name }), h('span', { class: 'n', text: String(n) }));
      filtersEl.appendChild(chip);
    });
  }

  function render() {
    renderFilters();
    sectionsEl.textContent = '';

    var total = 0;
    CATEGORIES.forEach(function (cat, ci) {
      if (state.cat !== 'all' && state.cat !== cat.id) return;
      var items = visibleItems(cat);
      if (!items.length) return;
      total += items.length;

      var grid = h('div', { class: 'grid' });
      items.forEach(function (it, i) { grid.appendChild(card(it, i)); });

      sectionsEl.appendChild(h('section', { class: 'group' },
        h('div', { class: 'group-head' },
          h('span', { class: 'group-no', text: String(ci + 1).padStart(2, '0') }),
          h('h2', { class: 'group-name', text: cat.name }),
          h('span', { class: 'group-rule' }),
          h('span', { class: 'group-count', text: items.length + ' 项' })
        ),
        cat.desc ? h('p', { class: 'group-desc', text: cat.desc }) : null,
        grid
      ));
    });

    countEl.textContent = String(total);
    emptyEl.hidden = total > 0;
  }

  /* ---------------- 最新更新时间（取所有条目的日期最大值） ---------------- */
  (function stamp() {
    var dates = [];
    CATEGORIES.forEach(function (c) {
      c.items.forEach(function (it) {
        metaParts(it.meta).forEach(function (t) {
          if (/^\d{4}-\d{2}-\d{2}$/.test(t)) dates.push(t);
        });
      });
    });
    dates.sort();
    updatedEl.textContent = dates.length ? dates[dates.length - 1] : '—';
  })();

  /* ---------------- 交互 ---------------- */
  var input = document.getElementById('q');
  input.addEventListener('input', function () {
    state.q = input.value.trim().toLowerCase();
    render();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input) {
      e.preventDefault();
      input.focus();
    } else if (e.key === 'Escape' && document.activeElement === input) {
      input.value = '';
      state.q = '';
      render();
      input.blur();
    }
  });

  render();
})();
