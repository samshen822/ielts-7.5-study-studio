#!/usr/bin/env python3
"""Build the v0.3.0 IELTS vocabulary shards.

Inputs are intentionally kept outside the repo:
- ATLAS_DIR: Word Atlas entry chunks fetched through the GitHub connector
  (CC BY 4.0; see THIRD_PARTY_NOTICES.md).
- COLLINS_DIR: collins-{1..5}.json connector responses derived from ECDICT
  (MIT; see THIRD_PARTY_NOTICES.md).
- WORDNET_DIR: Princeton WordNet dict files (see THIRD_PARTY_NOTICES.md).

The output is a re-edited learner lexicon: entries are selected, deduplicated,
levelled, topic-tagged and mapped to 52 weeks for this project.
"""
import collections
import glob
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATLAS_DIR = os.environ.get('ATLAS_DIR', '/tmp/atlas')
COLLINS_DIR = os.environ.get('COLLINS_DIR', '/tmp')
WORDNET_DIR = os.environ.get('WORDNET_DIR', '/tmp/lexdeps/package/dict')
TARGET = 8008

TOPICS = {
    'education': ('教育', 'education', '学校 课程 学生 教师 大学 学习 教育 考试 学位 学术 知识 培训 课堂 毕业'),
    'environment': ('环境', 'the environment', '环境 气候 污染 自然 生态 能源 碳 森林 海洋 动物 植物 废物 回收 天气 地球'),
    'technology': ('科技', 'technology', '技术 科技 计算机 电脑 网络 数字 软件 数据 机器 电子 互联网 设备 通信 科学'),
    'health': ('健康', 'health', '健康 医疗 疾病 医生 医院 身体 心理 饮食 运动 药 治疗 病人 营养'),
    'society': ('社会', 'society', '社会 人口 家庭 社区 文化 传统 价值观 关系 儿童 老人 婚姻 宗教 道德'),
    'economy': ('经济', 'the economy', '经济 市场 商业 公司 贸易 金融 银行 价格 投资 消费 就业 工业 农业 收入 税'),
    'culture': ('文化', 'culture', '文化 艺术 音乐 电影 文学 历史 语言 传统 节日 博物馆 戏剧 书籍'),
    'government': ('政府', 'government and policy', '政府 政策 法律 政治 国家 选举 议会 法院 权利 公共 行政 官员 民主'),
    'media': ('媒体', 'the media', '媒体 新闻 广告 电视 广播 报纸 杂志 信息 传播 记者 出版'),
    'city': ('城市', 'cities and transport', '城市 交通 道路 建筑 住房 街道 车辆 旅行 农村 地区 桥梁 机场'),
    'crime': ('犯罪', 'crime and law', '犯罪 警察 监狱 盗窃 暴力 毒品 武器 战争 军事 安全 惩罚 杀 偷 抢 欺诈 腐败'),
    'globalization': ('全球化', 'globalisation', '全球 国际 世界 外国 移民 贸易 跨国 海外 进口 出口 殖民 民族 国家'),
    'daily': ('日常生活', 'daily life', '日常 生活 家庭 食物 衣服 天气 时间 朋友 家 购物'),
    'work': ('工作', 'work', '工作 职业 员工 老板 办公室 职责 工资 面试 退休'),
    'science': ('科学', 'science', '科学 研究 实验 理论 物质 化学 物理 生物 宇宙'),
    'emotion': ('情感', 'feelings', '感情 情绪 快乐 悲伤 恐惧 爱 愤怒 希望 担心'),
    'thinking': ('思维', 'thinking and ideas', '思想 观点 概念 理由 判断 记忆 理解 意识 逻辑'),
}
ATLAS_TOPIC = {
    'daily': 'daily', 'society': 'society', 'nature': 'environment',
    'travel': 'city', 'thinking': 'thinking', 'health': 'health',
    'education': 'education', 'emotion': 'emotion', 'work': 'work',
    'arts': 'culture', 'economy': 'economy', 'technology': 'technology',
    'science': 'science', 'city': 'city', 'sport': 'health',
    'media': 'media', 'environment': 'environment',
    'government': 'government', 'history': 'culture',
}

PREFIXES = [
    ('inter', 'inter- 之间'), ('trans', 'trans- 跨越'), ('over', 'over- 过多/上方'),
    ('under', 'under- 不足/下方'), ('anti', 'anti- 反对'), ('auto', 'auto- 自动'),
    ('micro', 'micro- 微小'), ('multi', 'multi- 多'), ('pre', 'pre- 之前'),
    ('pro', 'pro- 支持/向前'), ('sub', 'sub- 下/次级'), ('super', 'super- 超级'),
    ('un', 'un- 不/相反'), ('in', 'in- 不/进入'), ('im', 'im- 不/进入'),
    ('dis', 'dis- 不/分开'), ('mis', 'mis- 错误'), ('re', 're- 再次/回来'),
    ('de', 'de- 去除/下降'), ('co', 'co- 共同'), ('bi', 'bi- 两'),
]
SUFFIXES = [
    ('tion', '-tion 名词'), ('sion', '-sion 名词'), ('ness', '-ness 状态'),
    ('ment', '-ment 名词'), ('ity', '-ity 性质'), ('ism', '-ism 主义/现象'),
    ('ist', '-ist 人'), ('able', '-able 能够'), ('ible', '-ible 能够'),
    ('ful', '-ful 充满'), ('less', '-less 没有'), ('ous', '-ous 充满/具有'),
    ('ive', '-ive 倾向于'), ('ize', '-ize 使成为'), ('ise', '-ise 使成为'),
    ('ify', '-ify 使成为'), ('ology', '-ology 学科'), ('graph', '-graph 记录'),
    ('scope', '-scope 观察'), ('phobia', '-phobia 恐惧'), ('ly', '-ly 副词'),
]


def load_atlas():
    out = []
    for path in glob.glob(os.path.join(ATLAS_DIR, '*.json')):
        if os.path.getsize(path) < 1000:
            continue
        data = json.load(open(path, encoding='utf-8'))
        text = data['result']['content'][1]['resource']['text']
        out.extend(json.loads(text))
    return out


def load_collins():
    out = []
    for stars in (5, 4, 3, 2, 1):
        path = os.path.join(COLLINS_DIR, f'collins-{stars}.json')
        data = json.load(open(path, encoding='utf-8'))
        text = data['result']['content'][1]['resource']['text']
        for line in text.splitlines():
            parts = line.split('\t')
            if len(parts) >= 3:
                out.append({'w': parts[0].strip(), 'stars': stars,
                            'ipa': parts[1].strip(), 'zh': parts[2].strip()})
    return out


def load_wordnet():
    index = {}
    offsets = {}
    for pos, name in [('n.', 'noun'), ('v.', 'verb'), ('adj.', 'adj'), ('adv.', 'adv')]:
        data_path = os.path.join(WORDNET_DIR, f'data.{name}')
        offsets[name] = {}
        with open(data_path, encoding='utf-8', errors='ignore') as fh:
            for line in fh:
                if line.startswith(' ') or ' | ' not in line:
                    continue
                off = line[:8]
                gloss = line.split(' | ', 1)[1].strip()
                offsets[name][off] = gloss
        with open(os.path.join(WORDNET_DIR, f'index.{name}'), encoding='utf-8', errors='ignore') as fh:
            for line in fh:
                if line.startswith(' '):
                    continue
                parts = line.split()
                if not parts:
                    continue
                word = parts[0].replace('_', ' ')
                # offsets are the trailing numeric tokens
                offs = [p for p in parts if re.fullmatch(r'\d{8}', p)]
                if offs:
                    index.setdefault(word, {}).setdefault(pos, []).extend(offsets[name].get(o, '') for o in offs)
    return index


def clean_zh(raw):
    text = re.sub(r'\[[^\]]*\]', '', raw or '')
    text = re.sub(r'^(n|v|vt|vi|adj|adv|prep|conj|pron|num|art|a|aux|int)\.\s*', '', text.strip())
    senses = []
    for chunk in re.split(r'[;；]', text):
        chunk = re.sub(r'^(n|v|vt|vi|adj|adv|prep|conj|pron|num|art|a|aux|int)\.\s*', '', chunk.strip())
        chunk = chunk.strip(' ,，')
        if chunk and chunk not in senses:
            senses.append(chunk)
    return re.sub(r'\s+', '', '；'.join(senses[:2]).replace(',', '；').replace('，', '；'))[:42]


def parse_pos(raw):
    m = re.search(r'\b(adj|adv|prep|conj|pron|num|art|aux|int|vt|vi|n|v|a)\.', raw or '')
    if not m:
        return 'n.'
    pos = m.group(1)
    return {'a': 'adj.', 'vt': 'v.', 'vi': 'v.'}.get(pos, pos + '.')


def normalize_ipa(raw):
    text = (raw or '').strip().strip('[]')
    repl = {'ә': 'ə', 'ɒ': 'ɒ', "'": 'ˈ', ':': 'ː', '.': '',
            'ei': 'eɪ', 'ai': 'aɪ', 'au': 'aʊ', 'əu': 'əʊ', 'iə': 'ɪə',
            'eə': 'eə', 'uə': 'ʊə', 'ɔi': 'ɔɪ'}
    for a, b in repl.items():
        text = text.replace(a, b)
    text = re.sub(r'\s+', '', text)
    return f'/{text}/' if text else ''


EN_TOPIC_STEMS = {
 'education': 'school student teach learn academ universit curricul literac numerac exam degree scholar',
 'environment': 'environ climat pollut ecolog carbon forest ocean animal plant waste recycl weather earth sustain biodivers',
 'technology': 'technolog comput digital software data machin electron internet device communic robot automat',
 'health': 'health medic diseas doctor hospital body mental diet exercis drug treat patient nutr cancer virus',
 'economy': 'econom market business trade financ bank price invest consum employ industr agricultur income tax profit',
 'culture': 'cultur art music film liter histor language tradition festival museum drama book religion',
 'government': 'govern polic law polit elect parliament court right public administr democrac minister',
 'media': 'media news advert televis broadcast newspaper magazine journalist publish internet',
 'city': 'city urban transport road building housing street vehicle travel rural bridge airport traffic',
 'crime': 'crime police prison theft violen drug weapon war militar punish murder fraud',
 'globalization': 'global internation foreign immigrat migration multinational worldwide',
 'work': 'work career employee employer office wage interview retire job profession',
 'science': 'scienc research experiment theory chemical physic biolog universe laboratory',
 'emotion': 'emotion feeling happy sad fear love anger hope worry joy grief',
 'thinking': 'idea concept reason judg memory understand conscious logic belief opinion',
}
def topic_for(word, zh):
    best, score = 'society', 0
    lower = word.lower()
    for topic, (_, _, keys) in TOPICS.items():
        s = sum(3 for k in keys.split() if k in zh)
        s += sum(2 for stem in EN_TOPIC_STEMS.get(topic, '').split() if stem in lower)
        if s > score:
            best, score = topic, s
    return best


def hook_for(word, zh):
    lower = word.lower()
    parts = []
    for prefix, label in PREFIXES:
        if lower.startswith(prefix) and len(lower) > len(prefix) + 3:
            parts.append(label)
            break
    for suffix, label in SUFFIXES:
        if lower.endswith(suffix) and len(lower) > len(suffix) + 3:
            parts.append(label)
            break
    core = re.split(r'[；，,]', zh)[0]
    if parts:
        return ' + '.join(parts) + f' → {core}'
    chunks = re.findall(r'[^aeiouy]*[aeiouy]+[^aeiouy]*?(?=[^aeiouy]*[aeiouy]|$)', lower)
    split = '-'.join(chunks) if ''.join(chunks) == lower and len(chunks) > 1 else lower
    return f'按音节 {split} 读，联想“{core}”'


def corpus_sentences():
    sentences = collections.defaultdict(list)
    bigrams = collections.defaultdict(collections.Counter)
    for path in glob.glob(os.path.join(ROOT, 'bank-*.js')):
        text = open(path, encoding='utf-8', errors='ignore').read()
        # Pull quoted English-looking strings only.
        for raw in re.findall(r'"([^"\\]{25,260})"', text):
            if not re.search(r'[A-Za-z]{3}', raw) or re.search(r'[\u4e00-\u9fff]', raw):
                continue
            for sent in re.split(r'(?<=[.!?])\s+', raw):
                words = re.findall(r"[A-Za-z][A-Za-z'-]*", sent)
                if not (6 <= len(words) <= 24):
                    continue
                lower = [w.lower() for w in words]
                for w in set(lower):
                    if len(sentences[w]) < 3:
                        sentences[w].append(sent.strip())
                for a, b in zip(lower, lower[1:]):
                    bigrams[a][f'{a} {b}'] += 1
                    bigrams[b][f'{a} {b}'] += 1
    return sentences, bigrams


STOP = set('the a an and or of to in on for with as by at from is are was were be been being this that these those it its their they we you he she i'.split())


def collocation(word, pos, topic, bigrams, zh=''):
    lower = word.lower()
    phrases = [(p, c) for p, c in bigrams.get(lower, {}).items()
               if all(w not in STOP and len(w) > 2 for w in p.split())]
    if phrases:
        return max(phrases, key=lambda x: x[1])[0]
    if pos == 'v.':
        return f'{lower} effectively'
    if pos == 'adj.':
        return f"{'an' if lower[0] in 'aeiou' else 'a'} {lower} approach"
    if pos == 'adv.':
        return f'{lower} important'
    if pos in ('prep.', 'conj.', 'pron.', 'art.'):
        return f'use “{lower}” in a sentence'
    if any(k in zh for k in ('反对', '抗议', '反应')):
        return f'public {lower}'
    if any(k in zh for k in ('问题', '忧虑', '担心', '风险', '危机')):
        return f'a major {lower}'
    if lower.endswith(('tion', 'sion', 'ment', 'ity', 'ness', 'ism')):
        return f'social {lower}'
    if any(k in zh for k in ('人', '者', '员', '家')):
        return f'a local {lower}'
    return f'a new {lower}'


def example(word, pos, topic, zh, sentences):
    lower = word.lower()
    for sent in sentences.get(lower, []):
        if re.search(rf'\b{re.escape(lower)}\b', sent, re.I):
            return sent
    topic_en = TOPICS[topic][1]
    seed = sum(ord(c) for c in lower) % 4
    if pos == 'v.':
        return [
            f'It is important to {lower} carefully in {topic_en}.',
            f'People may {lower} when conditions change.',
            f'The report explains how to {lower} effectively.',
            f'We need to {lower} before making a decision.',
        ][seed]
    if pos == 'adj.':
        return [
            f"This is {'an' if lower[0] in 'aeiou' else 'a'} {lower} issue in {topic_en}.",
            f'The result was {lower} for many people.',
            f"{'An' if lower[0] in 'aeiou' else 'A'} {lower} approach can improve the outcome.",
            f'The situation became {lower} over time.',
        ][seed]
    if pos == 'adv.':
        return [
            f'The policy changed {lower} over time.',
            f'The result was {lower} different from earlier findings.',
            f'People responded {lower} to the new policy.',
            f'This factor is {lower} important in {topic_en}.',
        ][seed]
    if pos in ('prep.', 'conj.', 'pron.', 'art.', 'num.'):
        return f'Use “{lower}” carefully in academic writing.'
    if any(k in zh for k in ('人', '者', '员', '家')):
        return f'The {lower} spoke about {topic_en} at the meeting.'
    if any(k in zh for k in ('地', '场所', '城市', '地区', '建筑', '房间')):
        return f'The {lower} is located near the city centre.'
    return [
        f'The {lower} has become a major topic in {topic_en}.',
        f'People disagree about the {lower} in {topic_en}.',
        f'The {lower} can affect everyday life.',
        f'Researchers are studying the {lower} in {topic_en}.',
    ][seed]


def simple_en(word, pos, zh, wordnet, topic='society'):
    entry = wordnet.get(word.lower(), {})
    glosses = entry.get(pos) or next(iter(entry.values()), [])
    if isinstance(glosses, str):
        glosses = [glosses]
    hints = {
        '反对': 'opposition reaction adverse', '关心': 'interest important affect',
        '问题': 'problem difficulty', '政策': 'policy plan', '发展': 'development growth',
        '影响': 'effect influence', '社会': 'society social', '教育': 'education school',
        '环境': 'environment natural', '经济': 'economy money market',
        '健康': 'health body disease', '文化': 'culture art', '政府': 'government political',
    }
    hint_words = set()
    for key, value in hints.items():
        if key in zh:
            hint_words.update(value.split())
    hint_words.update(TOPICS.get(topic, ('', '', ''))[1].replace('the ', '').split())
    def score(gloss):
        lower = gloss.lower()
        return sum(3 for w in hint_words if w in lower) - (2 if len(gloss) > 150 else 0)
    gloss = max(glosses, key=score) if glosses else ''
    if gloss:
        gloss = re.split(r';\s*"', gloss)[0]
        gloss = re.sub(r'\([^)]*\)', '', gloss).strip(' ;"')
        if gloss:
            return gloss[0].upper() + gloss[1:150].rstrip('.') + '.'
    core = re.split(r'[；，,]', zh)[0]
    return f'A useful IELTS word meaning “{core}”.'


def is_inflection(word, all_words):
    lower = word.lower()
    stems = []
    if lower.endswith('ies') and len(lower) > 4:
        stems.append(lower[:-3] + 'y')
    if lower.endswith('es') and len(lower) > 3:
        stems += [lower[:-2], lower[:-1]]
    if lower.endswith('s') and not lower.endswith(('ss', 'us', 'is')) and len(lower) > 3:
        stems.append(lower[:-1])
    if lower.endswith('ied') and len(lower) > 4:
        stems.append(lower[:-3] + 'y')
    if lower.endswith('ed') and len(lower) > 4:
        stems += [lower[:-2], lower[:-1], lower[:-2] + 'e']
    if lower.endswith('ing') and len(lower) > 5:
        stems += [lower[:-3], lower[:-3] + 'e']
    if lower.endswith('est') and len(lower) > 5:
        stems += [lower[:-3], lower[:-3] + 'e']
    if lower.endswith('er') and len(lower) > 4:
        stems += [lower[:-2], lower[:-2] + 'e']
    return any(s in all_words and s != lower for s in stems)


def valid_word(word):
    if ' ' in word or len(word) < 2:
        return False
    if not re.fullmatch(r"[A-Za-z][A-Za-z'-]*", word):
        return False
    if word.isupper() and word not in ('DNA', 'GDP'):
        return False
    if word.endswith("'s") or word in ("I'd", "I'll", "I'm", "I've"):
        return False
    return True


def main():
    atlas = load_atlas()
    collins = load_collins()
    wordnet = load_wordnet()
    sentences, bigrams = corpus_sentences()
    all_words = {x['w'].lower() for x in collins} | {x['w'].lower() for x in atlas}

    entries = {}
    for item in atlas:
        word = item['w'].strip()
        if not valid_word(word) or is_inflection(word, all_words):
            continue
        sense = (item.get('senses') or [{}])[0]
        pos = sense.get('pos') or 'n.'
        zh = clean_zh(sense.get('zh', ''))
        if not zh:
            continue
        ex = (item.get('ex') or [{}])[0]
        level = {'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5, 'C2': 5}.get(item.get('cefr'), 3)
        entries[word.lower()] = {
            'w': word, 'ipa': item.get('uk') or item.get('us') or '', 'pos': pos,
            'zh': zh, 'en': sense.get('en') or simple_en(word, pos, zh, wordnet, ATLAS_TOPIC.get(item.get('topic'), 'society')),
            'col': re.split(r'[｜|]', (item.get('col') or [''])[0])[0],
            'ex': ex.get('en') or example(word, pos, ATLAS_TOPIC.get(item.get('topic'), 'society'), zh, sentences),
            'hook': item.get('tip') or hook_for(word, zh),
            'topic': ATLAS_TOPIC.get(item.get('topic'), 'society'),
            'level': level, 'rank': level * 10000,
        }

    candidates = []
    for item in collins:
        word = item['w'].strip()
        key = word.lower()
        if key in entries or not valid_word(word) or is_inflection(word, all_words):
            continue
        zh = clean_zh(item['zh'])
        if not zh or len(zh) < 1:
            continue
        topic = topic_for(word, item['zh'])
        score = item['stars'] * 100
        if key in sentences:
            score += 25
        if key in wordnet:
            score += 20
        if re.search(r'(tion|sion|ity|ism|ist|ology|graph|scope|phobia|ment|ness|able|ible|ous|ive)$', key):
            score += 12
        if topic != 'society':
            score += 10
        if 4 <= len(key) <= 12:
            score += 5
        candidates.append((score, item, zh, topic))
    candidates.sort(key=lambda x: (-x[0], x[1]['w'].lower()))

    need = TARGET - len(entries)
    for score, item, zh, topic in candidates[:need]:
        word = item['w'].strip()
        pos = parse_pos(item['zh'])
        level = {5: 2, 4: 3, 3: 3, 2: 4, 1: 5}[item['stars']]
        entries[word.lower()] = {
            'w': word, 'ipa': normalize_ipa(item['ipa']), 'pos': pos, 'zh': zh,
            'en': simple_en(word, pos, zh, wordnet, topic),
            'col': collocation(word, pos, topic, bigrams, zh),
            'ex': example(word, pos, topic, zh, sentences),
            'hook': hook_for(word, zh), 'topic': topic, 'level': level,
            'rank': level * 10000 + (6 - item['stars']) * 1000,
        }

    ordered = sorted(entries.values(), key=lambda x: (x['rank'] + (sum(ord(c) * (i + 7) for i, c in enumerate(x['w'].lower())) % 900), x['w'].lower()))[:TARGET]
    assert len(ordered) == TARGET, len(ordered)
    for i, entry in enumerate(ordered):
        entry['id'] = f'V{i + 1:05d}'
        entry['week'] = i // 154 + 1

    shard_count = 8
    per = (TARGET + shard_count - 1) // shard_count
    for shard in range(shard_count):
        chunk = ordered[shard * per:(shard + 1) * per]
        rows = [[e['id'], e['w'], e['ipa'], e['pos'], e['zh'], e['en'], e['col'],
                 e['ex'], e['hook'], e['topic'], e['level'], e['week']] for e in chunk]
        path = os.path.join(ROOT, f'vocab-data-{shard + 1}.js')
        with open(path, 'w', encoding='utf-8') as fh:
            fh.write('/* IELTS vocabulary shard %d/%d v0.3.0 (@Sam). See THIRD_PARTY_NOTICES.md. */\n' % (shard + 1, shard_count))
            fh.write('window.__IELTS_VOCAB_SHARD__(')
            json.dump(rows, fh, ensure_ascii=False, separators=(',', ':'))
            fh.write(');\n')

    topics = sorted({e['topic'] for e in ordered})
    manifest = {
        'version': '0.3.0', 'total': TARGET,
        'shards': [f'vocab-data-{i + 1}.js' for i in range(shard_count)],
        'topics': topics,
        'fields': ['id', 'w', 'ipa', 'pos', 'zh', 'en', 'col', 'ex', 'hook', 'topic', 'level', 'week'],
    }
    with open(os.path.join(ROOT, 'vocab-manifest.js'), 'w', encoding='utf-8') as fh:
        fh.write('/* IELTS vocabulary manifest v0.3.0 (@Sam). */\n')
        fh.write('window.IELTS_VOCAB_MANIFEST=')
        json.dump(manifest, fh, ensure_ascii=False, separators=(',', ':'))
        fh.write(';\n')

    print('entries', len(ordered))
    print('levels', collections.Counter(e['level'] for e in ordered))
    print('topics', collections.Counter(e['topic'] for e in ordered))
    print('missing ipa', sum(not e['ipa'] for e in ordered))
    print('sample', json.dumps([ordered[i] for i in (0, 1000, 4000, 7000, 8007)], ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
