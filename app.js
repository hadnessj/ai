(() => {
  const PROMPTS = [
    {
      id: '1.1',
      chapter: '1',
      title: '1.1 Составить план подготовки',
      tags: [],
      materialsLabel: 'Материалы: тема, время и список вопросов',
      prompt: 'Готовлюсь к семинару по [дисциплина]. Время: [время в минутах]. Тема: [тема]. Вопросы преподавателя: [список или «пока нет»]. Обязательное чтение: [список или «не задано»]. Дай план из 3–4 шагов. Для каждого укажи время и что записать на бумаге или в конспекте. Уложись в общий лимит. Сохрани порядок и номера вопросов. Если время позволяет, оставь не менее 5 минут на устный ответ без чата. Если вопросов нет, пометь план как предварительный.',
      example: [
        'Вот как за 30 минут подготовиться по теме «Федерализм»:',
        { ol: [
          ['Первые 5 минут: ', 'выпиши понятия «федерация» и «субъект федерации».'],
          ['Следующие 10 минут: ', 'составь по заданному чтению схему полномочий.'],
          ['Ещё 10 минут: ', 'набросай тезисы к вопросам 1 и 2.'],
          ['Последние 5 минут: ', 'оставь на устный ответ на вопрос 2.']
        ]},
        'Отметь, где пришлось подглядывать.'
      ]
    },
    {
      id: '1.2',
      chapter: '1',
      title: '1.2 Разобрать список вопросов с фото',
      tags: ['photo'],
      materialsLabel: 'Материалы: фото или скриншот списка вопросов',
      prompt: 'Прикрепил фото [Вставь фото с вопросами]. Предмет: [дисциплина]. Перепиши вопросы дословно с исходной нумерацией. Неразборчивое пометь «[неразборчиво]» и укажи, что переснять. Для вопросов [номера или «все читаемые»] определи, чего ждут: определения, объяснения причины, сравнения или примера. Предложи по одному первому шагу. Готовых ответов не давай.',
      example: [
        { ul: [
          ['Вопрос 2: ', '«Чем федерация отличается от унитарного государства?» Здесь просят сравнить. Начни с того, как в каждом случае закреплены полномочия регионов.'],
          ['Вопрос 3: ', '«Назовите [неразборчиво]». Пересними нижнюю треть листа.']
        ]}
      ]
    },
    {
      id: '1.3',
      chapter: '1',
      title: '1.3 Построить короткий устный ответ',
      tags: ['doc'],
      materialsLabel: 'Материалы: вопрос, ваши тезисы и критерии',
      prompt: 'Вопрос № [номер]: [точная формулировка]. Мои тезисы: [2–5 тезисов]. Требования: [критерии]. Время ответа: [время]. Упорядочь тезисы в план устного ответа. Укажи один пробел в логике. Отметь, что сверить с источником. Задай одно вероятное уточнение преподавателя. Сплошной текст выступления не пиши.',
      example: [
        'За минуту успеешь дать определение, назвать критерий различия и привести пример из курса.',
        { ul: [
          ['Что уже есть: ', 'критерий различия у тебя сформулирован.'],
          ['Что сверить: ', 'подбери пример и проверь, как в выбранной стране закреплены полномочия регионов.'],
          ['Уточнение преподавателя: ', 'вправе ли унитарное государство передавать регионам часть полномочий?']
        ]}
      ]
    },
    {
      id: '2.1',
      chapter: '2',
      title: '2.1 Понять незнакомое понятие',
      tags: [],
      materialsLabel: 'Материалы: термин и ваш текущий уровень',
      prompt: 'Объясни [термин] для курса [дисциплина]. Я уже знаю [что знаю]. Путаю с [похожий термин или «не знаю с чем»]. Дай определение в одном предложении, один конкретный пример и один пограничный случай. Назови признак, по которому их различают. Отметь, если определение зависит от автора или учебника. Задай один вопрос на применение и дождись ответа.',
      example: [
        'В федерации полномочия центра и субъектов закреплены конституционно, как в Германии.',
        'Сложнее отличить федерацию от унитарного государства с широкой автономией регионов.',
        'Какую норму ты проверишь, чтобы понять, с каким устройством имеешь дело?'
      ]
    },
    {
      id: '2.2',
      chapter: '2',
      title: '2.2 Прочитать схему или карту',
      tags: ['photo'],
      materialsLabel: 'Материалы: фото карты, таблицы или схемы с легендой',
      prompt: 'Вложение: [фото карты, таблицы или схемы]. Непонятно: [конкретная деталь]. Сначала перечисли читаемые подписи, обозначения и значения. Отметь, каких данных не хватает. Затем пошагово покажи, как ответить на [мой вопрос] по видимым элементам. Отдели наблюдение от вывода. Если нужна нечитаемая легенда или подпись, укажи, что переснять.',
      example: [
        { ul: [
          ['Что видно: ', 'область А на карте темнее области Б.'],
          ['Чего не хватает: ', 'легенда обрезана, поэтому по цвету нельзя сказать, выше ли плотность населения в области А.'],
          ['Что переснять: ', 'пришли кадр, на котором видны цветовая шкала и единицы измерения.']
        ]}
      ]
    },
    {
      id: '2.3',
      chapter: '2',
      title: '2.3 Найти объяснение в учебнике',
      tags: ['book'],
      materialsLabel: 'Материалы: учебник или глава в PDF',
      prompt: 'Учебник: [автор, название]. Вложение: [файл]. Разбери [вопрос] по [глава или диапазон страниц]. Если диапазона нет, найди нужный раздел в оглавлении и назови его. Дай до 3 тезисов по тексту. Для каждого укажи страницу и уточни, печатная она или в PDF. Если страницы или текст не видны, попроси нужный фрагмент. Задай один вопрос, на который я смогу ответить своими словами.',
      example: [
        'В условном учебнике на с. 24, в главе «Формы государства», автор различает форму правления и территориальное устройство.',
        'Почему «республика» и «федерация» могут одновременно описывать одну страну?'
      ]
    },
    {
      id: '3.1',
      chapter: '3',
      title: '3.1 Проверить ход мысли',
      tags: ['doc'],
      materialsLabel: 'Материалы: текст вашего ответа и вопрос',
      prompt: 'Вопрос преподавателя: [вопрос]. Мой ответ: [текст]. Критерии: [требования или «не даны»]. Дай 4 коротких пункта: что получилось, где главный пробел, почему он мешает ответить, что уточнить. Процитируй конкретную фразу из моего ответа. Отдели пробел в рассуждении от факта, для которого нужен источник. Задай один вопрос, чтобы я сам исправил ответ.',
      example: [
        { ol: [
          ['Что получилось: ', 'ты назвал один общий признак.'],
          ['Главный пробел: ', 'из него нельзя заключить, что полномочия полностью совпадают.'],
          ['Что уточнить: ', 'во фразе «у них одинаковые полномочия» раскрой, какие именно полномочия ты имеешь в виду.'],
          ['Вопрос для правки: ', 'какой их вид ты можешь сравнить по материалам курса?']
        ]}
      ]
    },
    {
      id: '3.2',
      chapter: '3',
      title: '3.2 Проверить рукописный ответ',
      tags: ['photo', 'doc'],
      materialsLabel: 'Материалы: фото рукописи и точное условие',
      prompt: 'Вложение: [фото моего рукописного ответа]. Задание: [точная формулировка]. Перепиши нужный фрагмент дословно. Неразборчивое пометь «[неразборчиво]». Найди одну явную ошибку в читаемом тексте. Объясни, чего не хватает по условию, и дай одну подсказку. Если для проверки нужен нечитаемый фрагмент, сначала попроси переснять его и дождись нового фото.',
      example: [
        'На фото читается: «Причина: рост городов». В задании просят назвать две причины.',
        'Последнюю строку не разобрать. Возможно, там и есть вторая причина.',
        'Пришли нижнюю часть листа крупным планом, чтобы я мог проверить ответ целиком.'
      ]
    },
    {
      id: '3.3',
      chapter: '3',
      title: '3.3 Сверить тезисы с источником',
      tags: ['book', 'doc'],
      materialsLabel: 'Материалы: текст тезисов и файл источника',
      prompt: 'Мой ответ: [текст]. Файл прилагаю. Задано [глава или страницы] из [автор, название]. Разбей ответ на проверяемые утверждения. Для каждого дай один статус: «подтверждается», «противоречит тексту» или «не нашёл подтверждения на доступных страницах». К первым двум добавь номер страницы и короткую опору из текста. Если раздел недоступен, скажи, какой отрывок прислать. Выбери один тезис, который мне нужно пересмотреть первым.',
      example: [
        { ul: [
          ['Противоречит тексту (с. 24): ', 'тезис «автор считает эти понятия синонимами» — в условном фрагменте у них разные определения.'],
          ['Не нашёл подтверждения: ', 'для утверждения об истории терминов на доступной странице данных нет.']
        ]},
        'Начни пересмотр именно с первого тезиса.'
      ]
    },
    {
      id: '4.1',
      chapter: '4',
      title: '4.1 Репетиция вопросов преподавателя',
      tags: [],
      materialsLabel: 'Материалы: тема, курс и лимит времени',
      prompt: 'Проведи устную репетицию по [тема, вопросы или список понятий] для [курс, уровень]. Лимит: [время] или максимум [число] раундов. Начни только с первого вопроса. Задавай вопросы по одному и жди ответа. После каждого ответа назови одну сильную сторону и один пробел. При ошибке сначала дай одну подсказку и предложи вторую попытку. В конце назови две темы для повторения.',
      example: [
        'Вопрос 1.',
        'В описании страны есть слова «республика» и «федерация». Как понять, какое из них относится к форме правления, а какое к территориальному устройству?'
      ]
    },
    {
      id: '4.2',
      chapter: '4',
      title: '4.2 Сделать карточки по конспекту',
      tags: ['photo'],
      materialsLabel: 'Материалы: фото конспекта и тема',
      prompt: 'Вложение: [фото конспекта]. Тема: [тема]. Сделай [число, например 5] карточек по читаемым фрагментам. На лицевой стороне один вопрос, на обороте короткий ответ. Если материал позволяет, добавь хотя бы один вопрос на сравнение и один на применение. Придуманный пример для вопроса на применение пометь как учебный. Укажи, какие места не читаются. Спроси, начать ли проверку по одной карточке.',
      example: [
        'Карточка 1:',
        { ul: [
          ['Лицевая сторона: ', 'Как различить форму правления и территориальное устройство?'],
          ['Оборот: ', 'Форма правления описывает, как устроена высшая власть, а территориальное устройство показывает отношения центра и территорий.']
        ]},
        'Начнём проверку по одной карточке?'
      ]
    },
    {
      id: '4.3',
      chapter: '4',
      title: '4.3 Объяснить тему без чата и свериться',
      tags: ['book'],
      materialsLabel: 'Материалы: файл учебника, тема и раздел',
      hasVoiceModes: true,
      variants: {
        voice: {
          prompt: 'Вложение: [файл]. Тема: [тема]. Раздел: [глава или страницы]. Найди один читаемый отрывок и задай по нему один вопрос для минутного ответа. Укажи место в учебнике. Если раздел не виден, попроси прислать сам отрывок. Ответ пока не раскрывай. Я отвечу вслух через голосовой ввод и отправлю ответ. Дождись его, затем назови пропущенную мысль, укажи страницу и предложи перечитать нужный абзац.',
          example: [
            'Открой главу 2, с. 24, второй абзац.',
            'Почему форма правления и территориальное устройство отвечают на разные вопросы?',
            'Ответь вслух за минуту и отправь ответ через голосовой ввод.'
          ]
        },
        silent: {
          prompt: 'Вложение: [файл]. Тема: [тема]. Раздел: [глава или страницы]. Найди один читаемый отрывок и задай по нему один вопрос для минутного ответа. Укажи место в учебнике. Если раздел не виден, попроси прислать сам отрывок. Ответ пока не раскрывай. Я закрою чат, отвечу вслух и затем напишу по памяти, что сказал. Дождись моего текста, затем назови пропущенную мысль, укажи страницу и предложи перечитать нужный абзац.',
          example: [
            'Открой главу 2, с. 24, второй абзац.',
            'Почему форма правления и территориальное устройство отвечают на разные вопросы?',
            'Закрой чат и ответь вслух за минуту. Потом напиши, что сказал.'
          ]
        }
      }
    }
  ];

  const TAG_LABELS = {
    photo: 'Фото',
    book: 'Учебник',
    doc: 'Текст'
  };

  let activeChapter = '1';
  let activeFilter = 'all';
  let activePromptId = '1.1';
  let activeVoiceMode = 'voice';

  const chapterTabs = Array.from(document.querySelectorAll('.chapter-tab'));
  const filterBtns = Array.from(document.querySelectorAll('.material-filters .filter-btn'));
  const subpromptList = document.getElementById('subprompt-list');
  const detailTitle = document.getElementById('detail-title');
  const detailMaterials = document.getElementById('detail-materials');
  const detailPromptText = document.getElementById('detail-prompt-text');
  const detailExampleText = document.getElementById('detail-example-text');
  const voiceModeSwitch = document.getElementById('voice-mode-switch');
  const voiceModeBtns = Array.from(document.querySelectorAll('[data-voice-mode]'));
  const copyCatalogBtn = document.getElementById('copy-catalog-btn');
  const resetCatalogBtn = document.getElementById('reset-catalog-btn');
  const catalogStatus = document.getElementById('catalog-status');

  const guidePromptEl = document.getElementById('guide-prompt-text');
  const copyGuideBtn = document.getElementById('copy-guide-btn');
  const resetGuideBtn = document.getElementById('reset-guide-btn');
  const guideStatus = document.getElementById('guide-status');
  const printBtns = Array.from(document.querySelectorAll('[data-print-pdf]'));

  const editedPrompts = new Map();
  const initialGuideText = guidePromptEl ? guidePromptEl.textContent.trim() : '';
  const LITERAL_BRACKETS = new Set(['[неразборчиво]']);

  const normalizeSingleLine = (value) => {
    return (value || '')
      .replace(/\u00A0/g, ' ')
      .replace(/\r?\n+/g, ' ')
      .replace(/\s+/g, ' ');
  };

  const getLivePromptText = (el) => {
    if (!el) return '';
    if (!el.querySelector('.prompt-slot')) {
      return (el.innerText || el.textContent || '').replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    }
    let out = '';
    el.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        out += node.nodeValue || '';
      } else if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains('prompt-slot')) {
        const clean = normalizeSingleLine(node.textContent).trim();
        if (node.dataset.untouched === 'true' || !clean) {
          out += `[${node.dataset.placeholder || ''}]`;
        } else {
          out += clean;
        }
      } else {
        out += node.textContent || '';
      }
    });
    return out.replace(/\r\n/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();
  };

  const getPromptKey = (item) => {
    return item.hasVoiceModes ? `${item.id}:${activeVoiceMode}` : item.id;
  };

  const copyToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  };

  const setSlotState = (slot, { untouched, empty }) => {
    slot.dataset.untouched = untouched ? 'true' : 'false';
    slot.classList.toggle('is-untouched', untouched);
    slot.classList.toggle('is-filled', !untouched && !empty);
    slot.classList.toggle('is-empty', !untouched && empty);
  };

  const selectSlotContents = (slot) => {
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(slot);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const placeCaretAtEnd = (slot) => {
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(slot);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const insertPlainTextAtSelection = (slot, text) => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !slot.contains(selection.anchorNode)) {
      slot.textContent = text;
      placeCaretAtEnd(slot);
      return;
    }
    const range = selection.getRangeAt(0);
    range.deleteContents();
    const textNode = document.createTextNode(text);
    range.insertNode(textNode);
    range.setStartAfter(textNode);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
    slot.normalize();
  };

  const collectSlotStates = (container) => {
    return Array.from(container.querySelectorAll('.prompt-slot')).map((slot) => ({
      value: normalizeSingleLine(slot.textContent).trim(),
      untouched: slot.dataset.untouched === 'true'
    }));
  };

  const renderHighlightedPrompt = (container, text, savedSlots) => {
    if (!container) return;
    container.textContent = '';
    const parts = text.split(/(\[[^\]]+\])/g);
    let slotIndex = 0;

    parts.forEach((part) => {
      if (part.startsWith('[') && part.endsWith(']') && !LITERAL_BRACKETS.has(part)) {
        const placeholder = part.slice(1, -1);
        const span = document.createElement('span');
        span.className = 'prompt-slot';
        span.contentEditable = 'true';
        span.spellcheck = false;
        span.setAttribute('role', 'textbox');
        span.setAttribute('aria-multiline', 'false');
        span.setAttribute('aria-label', `Поле: ${placeholder}`);
        span.dataset.placeholder = placeholder;
        span.dataset.slotIndex = String(slotIndex);

        const saved = Array.isArray(savedSlots) ? savedSlots[slotIndex] : null;
        if (saved && !saved.untouched && saved.value) {
          span.textContent = saved.value;
          setSlotState(span, { untouched: false, empty: false });
        } else {
          span.textContent = placeholder;
          setSlotState(span, { untouched: true, empty: false });
        }

        slotIndex += 1;
        container.appendChild(span);
      } else if (part) {
        container.appendChild(document.createTextNode(part));
      }
    });
  };

  const bindPromptSlotEvents = (container, onChange) => {
    if (!container) return;

    const handleMutation = (slot) => {
      const raw = slot.textContent || '';
      const hasJunk = slot.children.length > 0 || /[\r\n]/.test(raw);
      const clean = normalizeSingleLine(raw);

      if (clean.trim() === '') {
        if (slot.childNodes.length > 0) {
          slot.textContent = '';
        }
        setSlotState(slot, { untouched: false, empty: true });
      } else {
        if (hasJunk) {
          slot.textContent = clean;
          placeCaretAtEnd(slot);
        }
        setSlotState(slot, { untouched: false, empty: false });
      }

      if (onChange) onChange();
    };

    container.addEventListener('focusin', (event) => {
      const slot = event.target instanceof Element ? event.target.closest('.prompt-slot') : null;
      if (!slot) return;
      if (slot.dataset.untouched === 'true') {
        selectSlotContents(slot);
      }
    });

    container.addEventListener('mouseup', (event) => {
      const slot = event.target instanceof Element ? event.target.closest('.prompt-slot') : null;
      if (!slot) return;
      if (slot.dataset.untouched === 'true') {
        event.preventDefault();
        selectSlotContents(slot);
      }
    });

    container.addEventListener('beforeinput', (event) => {
      const slot = event.target instanceof Element ? event.target.closest('.prompt-slot') : null;
      if (!slot) return;
      if (event.inputType === 'insertParagraph' || event.inputType === 'insertLineBreak') {
        event.preventDefault();
      }
    });

    container.addEventListener('keydown', (event) => {
      const slot = event.target instanceof Element ? event.target.closest('.prompt-slot') : null;
      if (!slot) return;

      if (event.key === 'Enter') {
        event.preventDefault();
        const slots = Array.from(container.querySelectorAll('.prompt-slot'));
        const idx = slots.indexOf(slot);
        if (idx >= 0 && idx + 1 < slots.length) {
          slots[idx + 1].focus();
        } else {
          slot.blur();
        }
        return;
      }

      if (event.key === 'Escape') {
        slot.blur();
      }
    });

    container.addEventListener('paste', (event) => {
      const slot = event.target instanceof Element ? event.target.closest('.prompt-slot') : null;
      if (!slot) return;
      event.preventDefault();
      const raw = (event.clipboardData || window.clipboardData)?.getData('text/plain') || '';
      const clean = normalizeSingleLine(raw).trim();
      insertPlainTextAtSelection(slot, clean);
      handleMutation(slot);
    });

    container.addEventListener('input', (event) => {
      const slot = event.target instanceof Element ? event.target.closest('.prompt-slot') : null;
      if (!slot) return;
      handleMutation(slot);
    });

    container.addEventListener('focusout', (event) => {
      const slot = event.target instanceof Element ? event.target.closest('.prompt-slot') : null;
      if (!slot) return;
      const clean = normalizeSingleLine(slot.textContent).trim();
      if (!clean) {
        slot.textContent = slot.dataset.placeholder || '';
        setSlotState(slot, { untouched: true, empty: false });
      } else if (slot.dataset.untouched === 'false' && slot.textContent !== clean) {
        slot.textContent = clean;
      }
      if (onChange) onChange();
    });
  };

  const getFilteredPrompts = () => {
    return PROMPTS.filter((item) => {
      const matchesChapter = activeFilter === 'all' ? item.chapter === activeChapter : true;
      const matchesFilter = activeFilter === 'all' || item.tags.includes(activeFilter);
      return matchesChapter && matchesFilter;
    });
  };

  const renderSubpromptList = () => {
    if (!subpromptList) return;
    const items = getFilteredPrompts();
    if (!items.some((item) => item.id === activePromptId) && items.length > 0) {
      activePromptId = items[0].id;
    }

    subpromptList.textContent = '';
    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'subprompt-btn' + (item.id === activePromptId ? ' is-active' : '');
      btn.dataset.promptId = item.id;

      const code = document.createElement('span');
      code.className = 'subprompt-code num';
      code.textContent = item.id;

      const name = document.createElement('span');
      name.className = 'subprompt-name';
      name.textContent = item.title.replace(/^\d+\.\d+\s*/, '');

      btn.appendChild(code);
      btn.appendChild(name);

      if (item.tags.length > 0) {
        const tags = document.createElement('span');
        tags.className = 'subprompt-tags';
        tags.textContent = item.tags.map((t) => TAG_LABELS[t]).join(', ');
        btn.appendChild(tags);
      }

      btn.addEventListener('click', () => {
        activePromptId = item.id;
        renderCatalog();
      });

      subpromptList.appendChild(btn);
    });
  };

  const getActivePromptContent = (item) => {
    if (item.hasVoiceModes && item.variants) {
      return item.variants[activeVoiceMode] || item.variants.voice;
    }
    return { prompt: item.prompt, example: item.example };
  };

  const renderExampleBlocks = (container, blocks) => {
    if (!container) return;
    container.textContent = '';
    const items = Array.isArray(blocks) ? blocks : [blocks];
    items.forEach((block) => {
      if (typeof block === 'string') {
        const p = document.createElement('p');
        p.textContent = block;
        container.appendChild(p);
      } else if (block && (block.ul || block.ol)) {
        const list = document.createElement(block.ol ? 'ol' : 'ul');
        const rows = block.ol || block.ul;
        rows.forEach((entry) => {
          const li = document.createElement('li');
          if (Array.isArray(entry)) {
            const strong = document.createElement('strong');
            strong.textContent = entry[0];
            li.appendChild(strong);
            li.appendChild(document.createTextNode(entry[1]));
          } else {
            li.textContent = entry;
          }
          list.appendChild(li);
        });
        container.appendChild(list);
      }
    });
  };

  const renderDetail = () => {
    const item = PROMPTS.find((p) => p.id === activePromptId) || PROMPTS[0];
    if (!item) return;
    const content = getActivePromptContent(item);

    if (detailTitle) detailTitle.textContent = item.title;
    if (detailMaterials) detailMaterials.textContent = item.materialsLabel;
    if (voiceModeSwitch) {
      voiceModeSwitch.hidden = !item.hasVoiceModes;
    }
    voiceModeBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.voiceMode === activeVoiceMode);
    });

    const key = getPromptKey(item);
    const saved = editedPrompts.get(key);
    renderHighlightedPrompt(detailPromptText, content.prompt, saved);
    renderExampleBlocks(detailExampleText, content.example);
  };

  const renderCatalog = () => {
    chapterTabs.forEach((tab) => {
      const selected = activeFilter === 'all' && tab.dataset.chapter === activeChapter;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    renderSubpromptList();
    renderDetail();
  };

  chapterTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activeFilter = 'all';
      activeChapter = tab.dataset.chapter || '1';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.filter === 'all'));
      renderCatalog();
    });

    tab.addEventListener('keydown', (event) => {
      let nextIdx = null;
      if (event.key === 'ArrowRight') nextIdx = (index + 1) % chapterTabs.length;
      else if (event.key === 'ArrowLeft') nextIdx = (index - 1 + chapterTabs.length) % chapterTabs.length;
      if (nextIdx !== null) {
        event.preventDefault();
        activeFilter = 'all';
        activeChapter = chapterTabs[nextIdx].dataset.chapter || '1';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.filter === 'all'));
        renderCatalog();
        chapterTabs[nextIdx].focus({ preventScroll: true });
      }
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCatalog();
    });
  });

  voiceModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeVoiceMode = btn.dataset.voiceMode || 'voice';
      renderDetail();
    });
  });

  if (detailPromptText) {
    bindPromptSlotEvents(detailPromptText, () => {
      const item = PROMPTS.find((p) => p.id === activePromptId) || PROMPTS[0];
      if (!item) return;
      editedPrompts.set(getPromptKey(item), collectSlotStates(detailPromptText));
    });
  }

  if (copyCatalogBtn) {
    copyCatalogBtn.addEventListener('click', async () => {
      if (!detailPromptText) return;
      const text = getLivePromptText(detailPromptText);
      try {
        await copyToClipboard(text);
        copyCatalogBtn.textContent = 'Скопировано ✓';
        if (catalogStatus) catalogStatus.textContent = 'Промпт скопирован в буфер обмена.';
        window.setTimeout(() => {
          copyCatalogBtn.textContent = 'Скопировать промпт';
          if (catalogStatus) catalogStatus.textContent = '';
        }, 2000);
      } catch {
        if (catalogStatus) catalogStatus.textContent = 'Выделите текст промпта и скопируйте вручную.';
      }
    });
  }

  if (resetCatalogBtn) {
    resetCatalogBtn.addEventListener('click', () => {
      const item = PROMPTS.find((p) => p.id === activePromptId) || PROMPTS[0];
      if (!item) return;
      editedPrompts.delete(getPromptKey(item));
      renderDetail();
      if (catalogStatus) {
        catalogStatus.textContent = 'Восстановлен исходный шаблон.';
        window.setTimeout(() => {
          if (catalogStatus) catalogStatus.textContent = '';
        }, 2000);
      }
    });
  }

  if (guidePromptEl && initialGuideText) {
    renderHighlightedPrompt(guidePromptEl, initialGuideText);
    bindPromptSlotEvents(guidePromptEl);
  }

  if (copyGuideBtn && guidePromptEl) {
    copyGuideBtn.addEventListener('click', async () => {
      const text = getLivePromptText(guidePromptEl);
      try {
        await copyToClipboard(text);
        copyGuideBtn.textContent = 'Скопировано ✓';
        if (guideStatus) guideStatus.textContent = 'Путеводитель скопирован в буфер обмена.';
        window.setTimeout(() => {
          copyGuideBtn.textContent = 'Скопировать путеводитель';
          if (guideStatus) guideStatus.textContent = '';
        }, 2000);
      } catch {
        if (guideStatus) guideStatus.textContent = 'Выделите текст и скопируйте вручную.';
      }
    });
  }

  if (resetGuideBtn && guidePromptEl) {
    resetGuideBtn.addEventListener('click', () => {
      renderHighlightedPrompt(guidePromptEl, initialGuideText);
      if (guideStatus) {
        guideStatus.textContent = 'Восстановлен исходный шаблон.';
        window.setTimeout(() => {
          if (guideStatus) guideStatus.textContent = '';
        }, 2000);
      }
    });
  }

  printBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.print();
    });
  });

  document.querySelectorAll('[data-chapter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const ch = link.dataset.chapterJump;
      if (!ch) return;
      activeFilter = 'all';
      activeChapter = ch;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.filter === 'all'));
      renderCatalog();
    });
  });

  renderCatalog();
})();
