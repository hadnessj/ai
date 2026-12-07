(() => {
  const TOC_TEXT = [
    '1) Подготовка к семинару: 1.1) Составить план подготовки; 1.2) Разобрать список вопросов с фото; 1.3) Построить короткий устный ответ.',
    '2) Разобраться в сложной теме: 2.1) Понять незнакомое понятие; 2.2) Прочитать схему или карту; 2.3) Найти объяснение в учебнике.',
    '3) Проверить свой ответ: 3.1) Проверить ход мысли; 3.2) Проверить рукописный ответ; 3.3) Сверить тезисы с источником.',
    '4) Потренироваться перед занятием: 4.1) Репетиция вопросов преподавателя; 4.2) Сделать карточки по конспекту; 4.3) Объяснить тему без чата и свериться.'
  ].join(' ');

  const PROMPTS = [
    {
      id: '1.1',
      chapter: '1',
      title: '1.1) Составить план подготовки',
      tags: [],
      materialsLabel: 'Материалы: тема, время и список вопросов',
      prompt: 'Готовлюсь к семинару по [дисциплина]. Время: [время в минутах]. Тема: [тема]. Вопросы преподавателя: [список или «пока нет»]. Обязательное чтение: [список или «не задано»]. Дай план из 3-4 шагов. Для каждого укажи время и что записать на бумаге или в конспекте. Уложись в общий лимит. Сохрани порядок и номера вопросов. Если время позволяет, оставь не менее 5 минут на устный ответ без чата. Если вопросов нет, пометь план как предварительный.',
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
      title: '1.2) Разобрать список вопросов с фото',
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
      title: '1.3) Построить короткий устный ответ',
      tags: ['doc'],
      materialsLabel: 'Материалы: вопрос, ваши тезисы и критерии',
      prompt: 'Вопрос № [номер]: [точная формулировка]. Мои тезисы: [2-5 тезисов]. Требования: [критерии]. Время ответа: [время]. Упорядочь тезисы в план устного ответа. Укажи один пробел в логике. Отметь, что сверить с источником. Задай одно вероятное уточнение преподавателя. Сплошной текст выступления не пиши.',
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
      title: '2.1) Понять незнакомое понятие',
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
      title: '2.2) Прочитать схему или карту',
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
      title: '2.3) Найти объяснение в учебнике',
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
      title: '3.1) Проверить ход мысли',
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
      title: '3.2) Проверить рукописный ответ',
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
      title: '3.3) Сверить тезисы с источником',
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
      title: '4.1) Репетиция вопросов преподавателя',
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
      title: '4.2) Сделать карточки по конспекту',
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
      title: '4.3) Объяснить тему без чата и свериться',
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
  const subjectInput = document.getElementById('subject-input');
  const topicInput = document.getElementById('topic-input');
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
  const includeTocToggle = document.getElementById('include-toc-toggle');
  const copyGuideBtn = document.getElementById('copy-guide-btn');
  const resetGuideBtn = document.getElementById('reset-guide-btn');
  const guideStatus = document.getElementById('guide-status');
  const printBtns = Array.from(document.querySelectorAll('[data-print-pdf]'));

  const editedPrompts = new Map();
  const initialGuideText = guidePromptEl ? guidePromptEl.textContent.trim() : '';

  const getLivePromptText = (el) => {
    if (!el) return '';
    return (el.innerText || el.textContent || '').replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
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

  const applyTopicSubstitution = (text) => {
    const subject = subjectInput ? subjectInput.value.trim() : '';
    const topic = topicInput ? topicInput.value.trim() : '';
    let result = text;
    if (subject) {
      result = result.replace(/\[дисциплина\]/g, subject);
    }
    if (topic) {
      result = result.replace(/\[тема\]/g, topic);
    }
    return result;
  };

  const renderHighlightedPrompt = (container, text) => {
    if (!container) return;
    container.textContent = '';
    const parts = text.split(/(\[[^\]]+\])/g);
    parts.forEach((part) => {
      if (part.startsWith('[') && part.endsWith(']')) {
        const span = document.createElement('span');
        span.className = 'prompt-placeholder';
        span.textContent = part;
        container.appendChild(span);
      } else if (part) {
        container.appendChild(document.createTextNode(part));
      }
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
      name.textContent = item.title.replace(/^\d+\.\d+\)\s*/, '');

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
    const formattedPrompt = saved !== undefined ? saved : applyTopicSubstitution(content.prompt);
    renderHighlightedPrompt(detailPromptText, formattedPrompt);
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

  if (subjectInput) {
    subjectInput.addEventListener('input', () => {
      renderDetail();
    });
  }

  if (topicInput) {
    topicInput.addEventListener('input', () => {
      renderDetail();
    });
  }

  if (detailPromptText) {
    detailPromptText.addEventListener('input', () => {
      const item = PROMPTS.find((p) => p.id === activePromptId) || PROMPTS[0];
      if (!item) return;
      editedPrompts.set(getPromptKey(item), getLivePromptText(detailPromptText));
    });
  }

  if (copyCatalogBtn) {
    copyCatalogBtn.addEventListener('click', async () => {
      if (!detailPromptText) return;
      const text = getLivePromptText(detailPromptText);
      try {
        await copyToClipboard(text);
        copyCatalogBtn.textContent = 'Скопировано';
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
  }

  if (copyGuideBtn && guidePromptEl) {
    copyGuideBtn.addEventListener('click', async () => {
      let text = getLivePromptText(guidePromptEl);
      if (includeTocToggle && includeTocToggle.checked) {
        text = text.replace('[вставь пункты 1-4 с номерами и названиями подситуаций]', TOC_TEXT);
      }
      try {
        await copyToClipboard(text);
        copyGuideBtn.textContent = 'Скопировано';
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
