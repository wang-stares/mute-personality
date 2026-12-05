(function () {
  'use strict';

  var TYPES = {
    MDAF: {
      n: '静音炸弹', e: 'MUTE BOMB',
      t: '你炸过，但没有人听见。',
      i: '你是那种在会议室被当众否掉方案、还能笑着说「我再改改」的人。所有情绪都被你压进一个很小的盒子里，盒子上贴着「没事」。你不是没有脾气，你是把脾气调成了只在凌晨两点播放。',
      q: '我不是不生气，我只是把生气的音量调到了只有我自己听得见。',
      o: '你大概很早就学会了：表达情绪不会让事情变好，只会让场面变难看。于是「忍一下」被你练成了本能，忍到最后，连你自己都以为你没有意见。',
      a: ['找一个不需要你体面的人，把盒子打开一条缝。', '爆炸不是失败，憋到爆炸才是。', '你不需要每次都说得对，你只需要有一次说出来。']
    },
    MDAR: {
      n: '人间蒸发', e: 'GHOST',
      t: '你不吵架，你只是不见了。',
      i: '冲突来的时候，你不解释、不反驳、不挥门。你只是安静地退出群聊、取消置顶、把备注改回原名。别人以为你放下了，其实你是在用消失，完成一场没有观众的抗议。',
      q: '我没有原谅你，我只是把你从我的世界里静音了。',
      o: '你很早就知道，吵赢没有用，解释也没有用。于是你学会了最省力的一种反击：不再出现。消失让你安全，也让你从来没有被真正听见过。',
      a: ['消失能止痛，但不能结案。', '有些话说完再走，你会走得更轻。', '你值得被听见，而不是被猜测。']
    },
    MDCF: {
      n: '已读不回', e: 'READ',
      t: '你憋着，但你会找一个树洞。',
      i: '你不在当场发作，也不会真的消失。你会把那句话截图，发给一个绝对安全的人，配一句「你看看他」。你在朋友面前是段子手，在当事人面前是「没事啊」。',
      q: '我在别人那里演了一百遍，在你这里只说了一句「没关系」。',
      o: '你需要一个缓冲带，一个能替你先接住情绪的人。没有 ta，你可能早就炸了。你把真话交给了第三人，因为第三人不会让你付出代价。',
      a: ['树洞很好，但树洞不能替你沟通。', '把「你看看他」改成「我跟你说」。', '你的朋友也希望被当成真朋友，而不是情绪回收站。']
    },
    MDCR: {
      n: '记账本人', e: 'LEDGER',
      t: '你不吵，你记账。',
      i: '每一件小事你都记得：哪句话、几点几分、当时谁在场。你不当场翻脸，你在心里开了一张表，公式自动求和。等到某一天，你会一次性把账单推过去，对方一脸茫然。',
      q: '我不是记仇，我是记性好，而且我讲道理。',
      o: '你相信事实、相信证据、相信「到时候你就知道了」。你把情绪整理成条目，因为情绪本身太乱，而条目让你觉得自己还控制得住。',
      a: ['账单可以早一点对，利息不用攒那么高。', '不是所有事都需要证据才能难过。', '偶尔允许自己无理取闹一次，天不会塌。']
    },
    MNAF: {
      n: '冷处理专家', e: 'COLD CASE',
      t: '你当场就冷静了，冷静得让人害怕。',
      i: '别人还在情绪里，你已经把话说清楚了：可以、不行、下次不必。你不吵不闹，语气平稳，然后一个人回去，把那件事在心里过一遍，再过一遍。',
      q: '我没有生气，我只是把你归类了。',
      o: '你学会用理性保护自己，因为情绪一旦出来，就很难收回去。冷静是你的盔甲，穿久了会忘记怎么脱。',
      a: ['冷静不是错，但别把冷静当成唯一的安全区。', '你可以说「这件事让我不舒服」，而不是只给结论。', '有些人需要你的温度，不只是你的判断。']
    },
    MNAR: {
      n: '静音切割', e: 'CUT',
      t: '你划线的速度，比你难过的速度快。',
      i: '你不解释、不回头、不留余地。你说「到此为止」的时候，语气平得像在报天气。别人觉得你狠，只有你知道，你是怕自己一软，就全盘皆输。',
      q: '我不是绝情，我是把刀先递给了自己。',
      o: '你被拖泥带水伤过，所以学会了先切断，再难过。你宁愿疼一下，也不愿意疼很久。',
      a: ['切断之前，给自己十秒钟说一句真心话。', '不是每段关系都值得留，但每段都值得被好好结束。', '你可以后悔，后悔不丢人。']
    },
    MNCF: {
      n: '微笑驳回', e: 'SMILE',
      t: '你拒绝人的时候，对方还会说谢谢。',
      i: '你有一种天赋：把「不行」说得像「下次一定」。你不喜欢冲突，也不喜欢委屈别人，于是你把边界包了一层糖。糖化了，边界还在。',
      q: '我笑着说不行，你以为是客气，其实那是我的底线。',
      o: '你太清楚场面有多脆，所以总在替所有人保全面子，包括那个正在为难你的人。',
      a: ['你可以不解释理由，拒绝不需要论证。', '你保住了所有人的面子，谁来保你的？', '偶尔让人失望一次，是关系的体检。']
    },
    MNCR: {
      n: '温柔拆台', e: 'SOFT CUT',
      t: '你当场说清楚，但给对方留了台阶。',
      i: '你不憋、不演、不拖。你会当场说「这个我不太舒服」，语气很轻，但意思很明确。你说完就过去了，不记账，也不回头翻。',
      q: '我把话说明白，是不想我们以后靠猜。',
      o: '你大概吃过「没说清楚」的亏，所以选择把话说在前面。你知道说清楚会疼一下，但不说清楚会疼很多年。',
      a: ['你的直接很珍贵，记得也给对方反应的时间。', '不是所有人都接得住坦白，别因此怀疑自己。', '你说完就放下了，这很厉害。']
    },
    SDAF: {
      n: '事后发疯', e: 'LATE NIGHT',
      t: '当场没事，回家发疯。',
      i: '事情发生的时候你愣了一下，甚至笑了一下。回到家，门一关，你在心里把那场戏重演了三十遍，每一遍你都赢了。然后你打开朋友圈，写了三百字，设置成「仅自己可见」。',
      q: '我当时的表情是「没关系」，我当时的内心是「你再说一遍」。',
      o: '你的反应总是慢半拍，因为你要先确认：我现在生气，安全吗？确认完了，人已经走了。',
      a: ['你的愤怒是有效的，它只是在等一个安全的地方。', '把「仅自己可见」改成发给一个人。', '下次试着在当场说半句，半句也比零句好。']
    },
    SDAR: {
      n: '延迟爆炸', e: 'DELAYED',
      t: '你的脾气有延迟，但从不缺席。',
      i: '你当场常常是沉默的那个，回去路上越想越气，最后在深夜发一条信息：「今天那件事，我想说一下。」你不喜欢当场冲突，但你不会让事情过去。',
      q: '我不是反应慢，我是在等一个不失控的自己。',
      o: '你怕说错话，所以宁愿晚点说。晚点说，至少说的是想清楚的话——虽然对方早就睡了。',
      a: ['延迟不是问题，隔夜才是。', '你可以先发一句「我刚没反应过来，但我不舒服」，剩下的明天说。', '你的克制值得被看见，也值得被回应。']
    },
    SDCF: {
      n: '复盘型嘴替', e: 'REPLAY',
      t: '你不在现场吵，你在饭桌上赢。',
      i: '你是朋友局里的最佳编剧。那场没吵赢的架，你能复述得比原版精彩十倍，连对方的语气都学得像。你说完就笑了，好像真的过去了。',
      q: '那天的架我没吵赢，但我复盘了十七遍。',
      o: '你需要观众，需要有人告诉你「你没毛病」。这不是虚荣，是你在给自己发一张「可以生气」的许可证。',
      a: ['复述是一种疗愈，但别只活在复述里。', '你已经在朋友那里赢了，试着在当事人那里也赢一次。', '你的幽默是盔甲，记得偶尔脱下来。']
    },
    SDCR: {
      n: '追责本人', e: 'CHASE',
      t: '你不留过夜账。',
      i: '你当场可能没接住，但你一定会回来把话说完。你不喜欢猜，也不喜欢被糊弄。你会问：「你当时那句话是什么意思？」问到你满意为止。',
      q: '我不是要吵架，我是要一个说法。',
      o: '你被含糊其辞伤过，所以你要求清楚。清楚让你安全，也让你显得不太好糊弄。',
      a: ['你要的是说法，不是胜负，记得区分。', '有些人给不出说法，那不是你的问题。', '你可以关掉这个案子，不必等一个判决。']
    },
    SNAF: {
      n: '情绪过山车', e: 'LOOP',
      t: '你当场就炸，炸完自己收拾。',
      i: '你的情绪来得快去得也快。你会在当场把话说重，然后一个人躲起来后悔，第二天装作什么都没发生。你不是虚伪，你只是不想让人担心。',
      q: '我发完火就后悔了，但我不会说对不起，我会给你带杯奶茶。',
      o: '你习惯了自己消化后果，因为你觉得情绪是你的责任。你把「对不起」翻译成了奶茶、外卖和一句「吃了吗」。',
      a: ['奶茶很好，但一句「我昨天有点过」更好。', '你不需要每次都自己收拾。', '你的情绪不是麻烦，是信息。']
    },
    SNAR: {
      n: '当场炸毛', e: 'POP',
      t: '你的情绪不隔夜，也不打折。',
      i: '你不憋、不忍、不装。不高兴就是不高兴，你会当场说、当场走、当场把门带上。你活得比大多数人都痛快，也比大多数人更容易被误解。',
      q: '我脾气不好，但我从不背后说人。',
      o: '你大概很早就发现，忍不会换来尊重，只会换来下一次。所以你选择当场解决，哪怕场面难看。',
      a: ['你的直率是稀缺品，别被「情绪稳定」绑架。', '炸完记得收尾，别让人只记住你的音量。', '你也有权脆弱，不只是有脾气。']
    },
    SNCF: {
      n: '人群稳定剂', e: 'ANCHOR',
      t: '你照顾了全场，除了你自己。',
      i: '你是那种在饭桌上第一个发现有人尴尬的人。你会接话、会递台阶、会把话题岔开。你也会表达，但你的表达永远先过一遍「这样说会不会让别人难受」的筛子。',
      q: '「都挺好的。」——你说的每一句「都挺好」，都在替别人省事。',
      o: '你很早就学会了读空气，因为读空气能让你安全。慢慢地，你成了那个负责让所有人舒服的人，除了你自己。',
      a: ['你可以先照顾自己，再照顾场面。', '不是所有沉默都需要你去填。', '你也可以当一次那个「不懂事」的人。']
    },
    SNCR: {
      n: '直球本人', e: 'STRAIGHT',
      t: '你说话不打草稿，但句句是真话。',
      i: '你不绕弯、不演、不猜。你喜欢就说喜欢，不舒服就说不舒服。你不擅长「高情商」，但你身边的人都知道，你说的话可以信。',
      q: '我不会说话，但我不会骗你。',
      o: '你试过委婉，发现太累，也太容易误会。于是你选择了最短的那条路，也顺便筛掉了那些只想听好话的人。',
      a: ['直球很好，记得带一点缓冲。', '不是所有人都准备好了接你的真话。', '你的真诚会筛掉很多人，也会留下对的人。']
    },
    MUTE: {
      hidden: true,
      n: '已静音', e: 'MUTED',
      t: '你不是没有声音，你是把音量调到了零。',
      i: '你答这套题的时候，几乎没有停顿。不是因为你确定，是因为这些反应你做过太多次了。你已经很久没有在任何人面前失控过——久到你自己也说不清，那是成熟，还是放弃。',
      q: '「我没事。」——这三个字，我说得比自己的名字还熟练。',
      o: '静音不是一天练成的。你大概试过发声，发现没有人接住，于是你学会了把声音收回来。收得多了，就再也找不到开关在哪。',
      a: ['今天找一个具体的人，说一句具体的话，哪怕只是「我最近有点累」。', '你不需要一直当那个让所有人放心的人。', '如果这句话让你心里一紧，那不是测试准，是你真的需要被听见。']
    }
  };

  /* ==================== 题目 ==================== */
  var QUESTIONS = [
    { a: 'M', q: '会议室里，你的方案被当众否掉。', o: [
      { t: '我当场把逻辑再讲一遍', v: 0 },
      { t: '我说「那我再改改」，其实很想解释', v: 1 },
      { t: '我点头说「好」，然后一个字都没再补充', v: 2 }] },
    { a: 'M', q: '朋友第五次迟到，你在楼下等了 25 分钟。', o: [
      { t: '「下次我按你说的时间，加半小时再出门。」', v: 0 },
      { t: '「没事，我也刚到。」', v: 1 },
      { t: '什么都不说，但下次约他，你会晚到 20 分钟', v: 2 }] },
    { a: 'M', q: '家里打来电话，你刚哭过，鼻音还没退。', o: [
      { t: '接起来，直接说「我刚哭了一场」', v: 0 },
      { t: '接起来，尽量用正常的语气', v: 1 },
      { t: '挂掉，回一句「在忙，晚点说」', v: 2 }] },
    { a: 'M', q: '有人对你说：「你脾气真好。」', o: [
      { t: '我认真解释：「其实我脾气不好」', v: 0 },
      { t: '我笑笑说「还行吧」，心里想：你还没见过我发火', v: 1 },
      { t: '我说「谢谢」，然后心里有点难过', v: 2 }] },
    { a: 'M', q: '你朋友圈里最常出现的状态是：', o: [
      { t: '好的坏的都发，一天三条', v: 0 },
      { t: '只发好的，难过的自己咽', v: 1 },
      { t: '半年可见，最近一条是去年', v: 2 }] },

    { a: 'D', q: '被人插队。', o: [
      { t: '我当场说「后面排队」', v: 0 },
      { t: '我看他一眼，没说话', v: 1 },
      { t: '我回家路上，想好了三句台词', v: 2 }] },
    { a: 'D', q: '吵架的时候，你的大脑：', o: [
      { t: '当场输出，句句到位', v: 0 },
      { t: '当场空白，事后金句频出', v: 1 },
      { t: '先冷静，第二天发一段长文字', v: 2 }] },
    { a: 'D', q: '收到一条让你不太舒服的消息。', o: [
      { t: '立刻回', v: 0 },
      { t: '已读，想两个小时再回', v: 1 },
      { t: '已读，不回，但记住了', v: 2 }] },
    { a: 'D', q: '委屈发生的那一刻，你：', o: [
      { t: '当场眼眶就红了', v: 0 },
      { t: '忍住，回到家才哭', v: 1 },
      { t: '当时没事，三天后洗澡时突然哭出来', v: 2 }] },
    { a: 'D', q: '你说「算了」的时候，通常意思是：', o: [
      { t: '真的算了', v: 0 },
      { t: '不想吵了', v: 1 },
      { t: '我记住了', v: 2 }] },

    { a: 'A', q: '情绪崩了之后，你最想：', o: [
      { t: '找个人说说话', v: 0 },
      { t: '一个人待着，但希望有人来敲门', v: 1 },
      { t: '一个人待着，谁也别找我', v: 2 }] },
    { a: 'A', q: '周末恢复能量的方式是：', o: [
      { t: '见朋友，越热闹越好', v: 0 },
      { t: '一个人看电影、逛超市', v: 1 },
      { t: '不出门，窗帘拉上', v: 2 }] },
    { a: 'A', q: '难过的时候，有人问你「怎么了」：', o: [
      { t: '我会说', v: 0 },
      { t: '我说「没事」', v: 1 },
      { t: '我说「真的没事」，然后把话题转走', v: 2 }] },
    { a: 'A', q: '你手机里最常打开的是：', o: [
      { t: '聊天框', v: 0 },
      { t: '外卖和购物', v: 1 },
      { t: '备忘录', v: 2 }] },
    { a: 'A', q: '深夜睡不着，你会：', o: [
      { t: '给朋友发消息', v: 0 },
      { t: '刷手机到没电', v: 1 },
      { t: '一个人躺着，把一件事想到第四十遍', v: 2 }] },

    { a: 'F', q: '群里有人阴阳你一句。', o: [
      { t: '我直接懋回去', v: 0 },
      { t: '我发个表情包糊过去', v: 1 },
      { t: '我当没看见，但截图存下来了', v: 2 }] },
    { a: 'F', q: '你更怕哪一种：', o: [
      { t: '被人讨厌', v: 1 },
      { t: '被人看穿', v: 2 },
      { t: '被人同情', v: 0 }] },
    { a: 'F', q: '「情绪稳定」这个词对你来说：', o: [
      { t: '是夸奖', v: 0 },
      { t: '是基本礼貌', v: 1 },
      { t: '是一种工伤', v: 2 }] },
    { a: 'F', q: '你什么时候会说真话：', o: [
      { t: '大部分时候都说', v: 0 },
      { t: '喝一点之后', v: 1 },
      { t: '对着陌生人', v: 2 }] },
    { a: 'F', q: '你最常说的一句谎是：', o: [
      { t: '「我不介意」', v: 0 },
      { t: '「我没事」', v: 1 },
      { t: '「我挺好的，真的」', v: 2 }] }
  ];

  var WARM = [
    { k: 'w1', q: '最后两题，和分数无关。<br>上一次真正哭出来，是什么时候？', o: [
      { t: '这周', k: 'a' }, { t: '这个月', k: 'b' }, { t: '记不清了', k: 'c' }] },
    { k: 'w2', q: '你手机的静音键，现在是开着的吗？', o: [
      { t: '一直静音', k: 'a' }, { t: '看场合', k: 'b' }, { t: '从不开', k: 'c' }] }
  ];

  var ALL = QUESTIONS.concat(WARM);
  var W1 = { a: '你这周哭过，然后照常把这一周过完了。', b: '这个月你哭过一次，之后没再提。', c: '你已经很久没哭了，久到你自己也记不清上次是什么时候。' };
  var W2 = { a: '你的手机常年静音，和你本人一样。', b: '你的手机看场合静音，你也一样。', c: '你的手机从不静音，但你的嘴会。' };


  /* ==================== 状态 ==================== */
  var state = { i: 0, ans: [], warm: [] };
  var lastResult = null;

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  /* ==================== 视图 ==================== */
  function show(name) {
    $$('.view').forEach(function (v) { v.classList.remove('on'); });
    var el = $('#view-' + name);
    if (el) el.classList.add('on');
    document.body.classList.toggle('testing', name === 'test');
    window.scrollTo(0, 0);
  }

  function goTest() {
    state = { i: 0, ans: [], warm: [] };
    lastResult = null;
    history.replaceState(null, '', location.pathname);
    show('test');
    renderQ();
  }

  /* ==================== 出题 ==================== */
  function renderQ() {
    var idx = state.i;
    var item = ALL[idx];
    var isWarm = idx >= QUESTIONS.length;
    var picked = isWarm ? state.warm[idx - QUESTIONS.length] : state.ans[idx];
    var total = ALL.length;
    var pct = Math.round(idx / total * 100);

    $('#stepText').textContent = pad(idx + 1) + ' / ' + total;
    $('#pctText').textContent = pct + '%';
    $('#pbar').style.width = pct + '%';

    var html = '';
    html += '<div class="qnum">QUESTION ' + pad(idx + 1) + '</div>';
    html += '<div class="qtext">' + item.q + '</div>';
    html += '<div class="opts">';
    item.o.forEach(function (o, oi) {
      html += '<button class="opt' + (picked === oi ? ' picked' : '') + '" data-oi="' + oi + '">' +
        '<span class="k">' + 'ABC'[oi] + '</span><span>' + o.t + '</span></button>';
    });
    html += '</div>';
    html += '<div class="qfoot"><button id="backBtn"' + (idx === 0 ? ' disabled' : '') + '>← 上一题</button>' +
      '<span>' + (isWarm ? '这一题不计分' : '不用想太久，第一反应更准') + '</span></div>';

    var wrap = $('#qwrap');
    wrap.innerHTML = html;
    wrap.style.animation = 'none';
    void wrap.offsetWidth;
    wrap.style.animation = 'fade .35s ease both';

    $$('#qwrap .opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var oi = parseInt(btn.getAttribute('data-oi'), 10);
        choose(oi);
      });
    });
    var back = $('#backBtn');
    if (back) back.addEventListener('click', backQ);
  }

  function choose(oi) {
    var idx = state.i;
    var isWarm = idx >= QUESTIONS.length;
    if (isWarm) { state.warm[idx - QUESTIONS.length] = oi; }
    else { state.ans[idx] = oi; }

    $$('#qwrap .opt').forEach(function (b, i) {
      b.classList.toggle('picked', i === oi);
    });

    setTimeout(function () {
      if (state.i < ALL.length - 1) { state.i++; renderQ(); }
      else { finish(); }
    }, 240);
  }

  function backQ() {
    if (state.i === 0) return;
    state.i--;
    renderQ();
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ==================== 计算 ==================== */
  function calc() {
    var sums = { M: 0, D: 0, A: 0, F: 0 };
    var lists = { M: [], D: [], A: [], F: [] };
    QUESTIONS.forEach(function (q, i) {
      var oi = state.ans[i] || 0;
      var v = q.o[oi].v;
      sums[q.a] += v;
      lists[q.a].push(v);
    });
    var pct = function (a) { return Math.round(sums[a] / (lists[a].length * 2) * 100); };
    var high = function (a) {
      if (sums[a] >= 6) return true;
      if (sums[a] <= 4) return false;
      return lists[a][lists[a].length - 1] >= 1;
    };
    var code = (high('M') ? 'M' : 'S') + (high('D') ? 'D' : 'N') + (high('A') ? 'A' : 'C') + (high('F') ? 'F' : 'R');
    var hidden = pct('M') >= 90 && pct('F') >= 80 && state.warm[0] === 2;
    return {
      code: hidden ? 'MUTE' : code,
      hidden: hidden,
      pct: { '静音度': pct('M'), '时差': pct('D'), '独处': pct('A'), '体面': pct('F') },
      mute: pct('M')
    };
  }

  function finish() {
    var r = calc();
    lastResult = r;
    show('loading');
    var tips = ['正在读取你的静音记录', '正在统计你咽下去的话', '正在还原你当时的表情'];
    var n = 0;
    var timer = setInterval(function () {
      n = (n + 1) % tips.length;
      $('#loadcore').textContent = tips[n];
    }, 520);
    setTimeout(function () {
      clearInterval(timer);
      history.replaceState(null, '', '#r=' + r.code);
      renderResult(r, true);
    }, 1650);
  }

  /* ==================== 结果 ==================== */
  function flip(code, idx) {
    var arr = code.split('');
    var map = { M: 'S', S: 'M', D: 'N', N: 'D', A: 'C', C: 'A', F: 'R', R: 'F' };
    arr[idx] = map[arr[idx]];
    return arr.join('');
  }

  function opposite(code) {
    var map = { M: 'S', S: 'M', D: 'N', N: 'D', A: 'C', C: 'A', F: 'R', R: 'F' };
    return code.split('').map(function (c) { return map[c]; }).join('');
  }

  function dimsHTML(pctObj) {
    var html = '<div class="dims">';
    Object.keys(pctObj).forEach(function (k) {
      var v = pctObj[k];
      html += '<div class="dim"><span>' + k + '</span><div class="dimtrack"><i class="' + (v >= 60 ? 'hot' : '') +
        '" style="width:' + v + '%"></i></div><span>' + v + '</span></div>';
    });
    html += '</div>';
    return html;
  }

  function copyHTML(code) {
    var T = TYPES[code];
    var html = '<div class="copy">';
    html += '<h3>你的静音方式</h3><p>' + T.i + '</p>';
    html += '<blockquote>' + T.q + '</blockquote>';
    html += '<h3>你是怎么练成的</h3><p>' + T.o + '</p>';
    html += '<h3>给你的三句话</h3><ol>';
    T.a.forEach(function (x) { html += '<li>' + x + '</li>'; });
    html += '</ol></div>';
    return html;
  }

  function renderResult(r, withScore) {
    var code = r.code;
    var T = TYPES[code];
    var buddy = T.hidden ? null : TYPES[flip(code, 3)];
    var clash = T.hidden ? null : TYPES[opposite(code)];
    var w1 = state.warm[0], w2 = state.warm[1];
    var personal = '';
    if (withScore && w1 !== undefined) {
      personal = '<div class="personal"><b>' + W1[WARM[0].o[w1].k] + '</b><br><b>' + W2[WARM[1].o[w2].k] + '</b></div>';
    }

    var html = '';
    html += '<div class="rh-label">' + (T.hidden ? '你解锁了隐藏人格 · 16 种之外的第 17 种' : '你的静音方式是') + '</div>';
    html += '<div class="rh-code">' + code.split('').join('-') + '</div>';
    html += '<h2 class="rh-name' + (T.hidden ? ' hidden' : '') + '">' + T.n + '</h2>';
    html += '<div class="rh-en">' + T.e + '</div>';
    html += '<p class="rh-tag">' + T.t + '</p>';
    html += personal;

    if (withScore) {
      var label = r.mute >= 50 ? '静音指数' : '外放指数';
      var val = r.mute >= 50 ? r.mute : 100 - r.mute;
      html += '<div class="scorecard"><div class="scorebig"><small>' + label + '</small>' + val + '</div>' + dimsHTML(r.pct) + '</div>';
    }

    html += copyHTML(code);

    if (!T.hidden) {
      html += '<div class="relate">' +
        '<div class="relcard"><span>最懂你的人</span><b>' + buddy.n + '</b><p>同一种静音方式，只是戴不戴面具的区别。你们不用解释，就知道对方那句「没事」是什么意思。</p></div>' +
        '<div class="relcard"><span>最容易互相消耗</span><b>' + clash.n + '</b><p>你们处理情绪的方式正好相反，谁都没有错，但每次沟通都像在翻译。</p></div>' +
        '</div>';
    } else {
      html += '<div class="relate"><div class="relcard" style="grid-column:1/-1"><span>写在最后</span><b>这条不是标签，是提醒。</b><p>如果你已经很久没有在人前说过一句真心话，那今天可以试一次。找一个安全的人，说一句「我最近有点累」，不用解释，不用铺垫。如果连一个这样的人也想不出来，或者你持续低落超过两周，请认真考虑找专业帮助——那不是矫情，那是照顾自己。</p></div></div>';
    }

    html += '<div class="share"><h3>把这张卡发出去</h3><div class="sharebtns">' +
      '<button class="btn primary" id="makePoster">生成结果海报</button>' +
      '<button class="btn ghost" id="shareBtn">发给朋友</button>' +
      '<button class="btn ghost" id="copyBtn">复制文案</button>' +
      '</div></div>';

    html += '<div class="after"><button data-go="test" id="againBtn">再测一次</button><a href="#gallery">看全部 16 型</a><button data-go="home">回到首页</button></div>';

    var wrap = $('#resultWrap');
    wrap.innerHTML = html;
    show('result');

    bindResult(code);
  }

  function shareText(code) {
    var T = TYPES[code];
    return '我测出了「' + T.n + '」' + T.e + '。\n' + T.t + '\n' + T.q + '\n\n你是哪一种静音方式？';
  }

  function shareURL(code) {
    return location.origin + location.pathname + '?t=' + code;
  }

  function bindResult(code) {
    $('#copyBtn').addEventListener('click', function () {
      copyToClipboard(shareText(code) + '\n' + shareURL(code));
      toast('文案已复制');
    });

    $('#shareBtn').addEventListener('click', function () {
      var url = shareURL(code);
      if (navigator.share) {
        navigator.share({ title: '静音人格测试', text: shareText(code), url: url }).catch(function () {});
      } else {
        copyToClipboard(shareText(code) + '\n' + url);
        toast('链接已复制，去粘贴给朋友');
      }
    });

    $('#makePoster').addEventListener('click', function () {
      openPoster(code, lastResult);
    });
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    } else { fallbackCopy(text); }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.createElement('div');
    el.textContent = msg;
    el.style.cssText = 'position:fixed;left:50%;bottom:8vh;transform:translateX(-50%);background:#D9FF3D;color:#0A0A0B;' +
      'padding:12px 22px;font-size:13px;font-weight:700;z-index:99999;letter-spacing:.04em';
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, 1800);
  }

  /* ==================== 海报 ==================== */
  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    var line = '';
    var lines = [];
    for (var i = 0; i < text.length; i++) {
      var test = line + text[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = text[i];
      } else { line = test; }
    }
    if (line) lines.push(line);
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
    }
    lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * lineHeight); });
    return y + lines.length * lineHeight;
  }

  function letterSpaced(ctx, text, x, y, spacing) {
    var cur = x;
    for (var i = 0; i < text.length; i++) {
      ctx.fillText(text[i], cur, y);
      cur += ctx.measureText(text[i]).width + spacing;
    }
  }

  function openPoster(code, r) {
    var T = TYPES[code];
    var canvas = $('#poster');
    var W = 1080, H = 1440;
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');

    var paint = function () {
      ctx.fillStyle = '#0A0A0B';
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(243,240,233,0.05)';
      ctx.lineWidth = 1;
      for (var gy = 0; gy < H; gy += 90) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }

      ctx.fillStyle = '#D9FF3D';
      ctx.font = '700 24px "Noto Sans SC", sans-serif';
      letterSpaced(ctx, 'MUTE PERSONALITY TEST', 80, 104, 5);

      ctx.fillStyle = 'rgba(243,240,233,0.45)';
      ctx.font = '400 22px "Noto Sans SC", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('静音人格 · 2026', W - 80, 104);
      ctx.textAlign = 'left';

      ctx.strokeStyle = 'rgba(243,240,233,0.18)';
      ctx.beginPath(); ctx.moveTo(80, 144); ctx.lineTo(1000, 144); ctx.stroke();

      ctx.fillStyle = '#D9FF3D';
      ctx.font = '600 28px "Noto Serif SC", serif';
      letterSpaced(ctx, code.split('').join(' '), 80, 228, 4);

      ctx.fillStyle = 'rgba(243,240,233,0.32)';
      ctx.font = '300 24px "Noto Sans SC", sans-serif';
      ctx.fillText('你 的 静 音 方 式 是', 80, 320);

      ctx.fillStyle = '#F3F0E9';
      var nameSize = Math.min(184, Math.floor(900 / T.n.length));
      ctx.font = '900 ' + nameSize + 'px "Noto Serif SC", serif';
      ctx.fillText(T.n, 74, 500);

      ctx.fillStyle = 'rgba(243,240,233,0.4)';
      ctx.font = '500 22px "Noto Sans SC", sans-serif';
      letterSpaced(ctx, T.e, 82, 556, 6);

      ctx.fillStyle = 'rgba(243,240,233,0.92)';
      ctx.font = '400 38px "Noto Serif SC", serif';
      wrapText(ctx, T.t, 80, 650, 900, 58, 2);

      ctx.strokeStyle = 'rgba(243,240,233,0.18)';
      ctx.beginPath(); ctx.moveTo(80, 750); ctx.lineTo(1000, 750); ctx.stroke();

      ctx.fillStyle = '#F3F0E9';
      ctx.font = '400 40px "Noto Serif SC", serif';
      var qEnd = wrapText(ctx, T.q, 80, 840, 880, 68, 4);

      // 波形：最后一段被静音
      var baseY = Math.max(1120, qEnd + 80), bx = 80, bw = 12, gap = 9, total = 42;
      for (var i = 0; i < total; i++) {
        var flat = i >= total - 11;
        var hh = flat ? 2 : (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1 * 58 + 8);
        ctx.fillStyle = flat ? '#D9FF3D' : 'rgba(243,240,233,0.28)';
        ctx.fillRect(bx + i * (bw + gap), baseY - hh / 2, bw, hh);
      }
      ctx.fillStyle = 'rgba(243,240,233,0.3)';
      ctx.font = '400 18px "Noto Sans SC", sans-serif';
      letterSpaced(ctx, 'MUTED', 80, baseY + 62, 4);

      var mute = r ? r.mute : 50;
      var label = mute >= 50 ? '静音指数' : '外放指数';
      var shown = mute >= 50 ? mute : 100 - mute;
      var iy = Math.max(baseY + 138, 1288);
      ctx.fillStyle = 'rgba(243,240,233,0.5)';
      ctx.font = '400 20px "Noto Sans SC", sans-serif';
      ctx.fillText(label, 80, iy);
      ctx.fillStyle = '#D9FF3D';
      ctx.font = '700 20px "Noto Sans SC", sans-serif';
      ctx.fillText(String(shown), 190, iy);
      ctx.fillStyle = 'rgba(243,240,233,0.12)';
      ctx.fillRect(240, iy - 7, 760, 3);
      ctx.fillStyle = '#D9FF3D';
      ctx.fillRect(240, iy - 7, 760 * shown / 100, 3);

      ctx.fillStyle = 'rgba(243,240,233,0.3)';
      ctx.font = '400 19px "Noto Sans SC", sans-serif';
      ctx.fillText(location.host + location.pathname, 80, 1362);
      ctx.textAlign = 'right';
      ctx.fillText('你是哪一种？', 1000, 1362);
      ctx.textAlign = 'left';

      var url = canvas.toDataURL('image/png');
      var dl = $('#posterDownload');
      dl.href = url;
      dl.download = '静音人格-' + T.n + '.png';
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(paint).catch(paint);
    } else { setTimeout(paint, 100); }

    $('#posterbox').classList.add('on');
  }

  /* ==================== 图鉴 ==================== */
  var ORDER = ['MDAF', 'MDAR', 'MDCF', 'MDCR', 'MNAF', 'MNAR', 'MNCF', 'MNCR',
    'SDAF', 'SDAR', 'SDCF', 'SDCR', 'SNAF', 'SNAR', 'SNCF', 'SNCR'];

  function buildGallery() {
    var html = '';
    ORDER.forEach(function (code, i) {
      var T = TYPES[code];
      html += '<button class="gcard" data-code="' + code + '">' +
        '<span class="gc">' + pad(i + 1) + ' / ' + code.split('').join('-') + '</span>' +
        '<span class="gn">' + T.n + '</span>' +
        '<span class="gt">' + T.t + '</span></button>';
    });
    $('#ggrid').innerHTML = html;
    $$('#ggrid .gcard').forEach(function (c) {
      c.addEventListener('click', function () { openType(c.getAttribute('data-code')); });
    });
  }

  function openType(code) {
    var T = TYPES[code];
    var html = '<div class="rh-code">' + code.split('').join('-') + '</div>' +
      '<h2 class="rh-name">' + T.n + '</h2>' +
      '<div class="rh-en">' + T.e + '</div>' +
      '<p class="rh-tag" style="margin-top:18px">' + T.t + '</p>' +
      copyHTML(code) +
      '<div class="sharebtns" style="margin-top:40px"><button class="btn primary" id="modalTest">测测我是哪一种</button></div>';
    $('#modalBody').innerHTML = html;
    $('#modal').classList.add('on');
    $('#modalTest').addEventListener('click', function () {
      $('#modal').classList.remove('on');
      goTest();
    });
  }

  /* ==================== 初始化 ==================== */
  function buildWave() {
    var html = '';
    for (var i = 0; i < 92; i++) {
      var flat = i > 68;
      var h = flat ? 2 : Math.round(10 + Math.random() * 90);
      var dur = (1.6 + Math.random() * 2.2).toFixed(2);
      var delay = (Math.random() * -3).toFixed(2);
      html += '<b class="' + (flat ? 'flat' : '') + '" style="height:' + h + '%;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></b>';
    }
    $('#wave').innerHTML = html;
  }

  function buildTicker() {
    var names = ORDER.map(function (c) { return TYPES[c].n; });
    var line = names.map(function (n) { return '<span>' + n + '</span>'; }).join('');
    $('#ticker').innerHTML = line + line;
  }

  function getParam(name) {
    var m = new RegExp('[?&]' + name + '=([^&]+)').exec(location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function init() {
    buildWave();
    buildTicker();
    buildGallery();

    var t = getParam('t');
    if (t && TYPES[t]) {
      var fb = $('#friendbar');
      fb.hidden = false;
      fb.innerHTML = '<span>你的朋友是 <b>' + TYPES[t].n + '</b> · ' + TYPES[t].t + '</span>' +
        '<button class="mini btn" id="fbGo">测测我是哪一种 →</button>';
      $('#fbGo').addEventListener('click', goTest);
    }

    var hash = location.hash;
    var rm = /^#r=([A-Z]{4})$/.exec(hash);
    if (rm && TYPES[rm[1]]) {
      lastResult = { code: rm[1], mute: 50, pct: null };
      renderResult(lastResult, false);
    } else {
      show('home');
    }

    document.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('[data-go]') : null;
      if (!el) return;
      e.preventDefault();
      var go = el.getAttribute('data-go');
      if (go === 'test') goTest();
      else { show(go); history.replaceState(null, '', location.pathname); }
    });

    window.addEventListener('hashchange', function () {
      if (location.hash === '#gallery') show('gallery');
      else if (location.hash === '#about') { show('home'); var a = $('#about'); if (a) a.scrollIntoView({ behavior: 'smooth' }); }
      else if (location.hash === '#/' || location.hash === '') show('home');
    });

    $('#modalClose').addEventListener('click', function () { $('#modal').classList.remove('on'); });
    $('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') $('#modal').classList.remove('on'); });
    $('#posterClose').addEventListener('click', function () { $('#posterbox').classList.remove('on'); });
    $('#posterbox').addEventListener('click', function (e) { if (e.target.id === 'posterbox') $('#posterbox').classList.remove('on'); });
    $('#posterCopy').addEventListener('click', function () {
      if (lastResult) { copyToClipboard(shareText(lastResult.code) + '\n' + shareURL(lastResult.code)); toast('文案已复制'); }
    });

    document.addEventListener('keydown', function (e) {
      if (!$('#view-test').classList.contains('on')) return;
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        var oi = parseInt(e.key, 10) - 1;
        var btns = $$('#qwrap .opt');
        if (btns[oi]) btns[oi].click();
      }
      if (e.key === 'ArrowLeft') backQ();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
