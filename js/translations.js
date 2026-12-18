export const translations = {
  en: {
    ui: {
      title: "Simple Prompt Generator",
      description: "Create better ChatGPT prompts in seconds. Choose a task, add your details, customize the response, and copy your ready-to-use prompt.",
      taskHeading: "Choose a task",
      taskGroupLabel: "Task category",
      detailsHeading: "Add details",
      detailsDescription: "Describe what you want to accomplish, then add an audience and any response preferences.",
      promptLabel: "Generated prompt",
      copyButton: "Copy prompt",
      languageGroupLabel: "Language",
      englishLanguage: "English",
      turkishLanguage: "Turkish",
      fields: {
        context: { label: "What do you want to accomplish?", placeholder: "" },
        audience: { label: "Audience", placeholder: "e.g., customers" },
        format: { label: "Format", placeholder: "e.g., a short explanation" },
        tone: { label: "Tone", placeholder: "e.g., professional" },
        length: { label: "Length", placeholder: "e.g., around 100 words" }
      },
      suggestionsLabel: "{label} suggestions"
    },
    prompt: {
      audience: "Audience",
      preferencesHeading: "Response preferences:",
      format: "Format",
      tone: "Tone",
      length: "Length",
      clarification: "Ask concise clarifying questions only if essential information is missing. Do not invent facts, context, or constraints."
    },
    messages: {
      copySuccess: "Prompt copied to clipboard.",
      copyError: "Copy failed. Select the prompt and copy it manually."
    },
    tasks: {
      drafting: {
        label: "Drafting",
        instruction: "Create new content based on the user's brief.",
        contextLabel: "Brief",
        contextPlaceholder: "Describe what you want written and include any key details.",
        suggestions: {
          audience: [{ id: "team", label: "My team" }, { id: "new-team-member", label: "A new team member" }, { id: "customers", label: "Customers" }],
          format: [{ id: "email", label: "Email" }, { id: "announcement", label: "Announcement" }, { id: "message", label: "Message" }],
          tone: [{ id: "friendly", label: "Friendly" }, { id: "professional", label: "Professional" }, { id: "conversational", label: "Conversational" }],
          length: [{ id: "50-words", label: "50 words" }, { id: "100-words", label: "100 words" }, { id: "200-words", label: "200 words" }]
        }
      },
      summarizing: {
        label: "Summarizing",
        instruction: "Summarize supplied source material, preserving key facts without inventing information.",
        contextLabel: "Source material or summary goal",
        contextPlaceholder: "Paste source material or describe what should be summarized.",
        suggestions: {
          audience: [{ id: "team", label: "My team" }, { id: "executives", label: "Executives" }, { id: "general-audience", label: "A general audience" }],
          format: [{ id: "bullet-points", label: "Bullet points" }, { id: "short-paragraph", label: "Short paragraph" }, { id: "key-takeaways", label: "Key takeaways" }],
          tone: [{ id: "clear", label: "Clear" }, { id: "professional", label: "Professional" }, { id: "simple", label: "Simple" }],
          length: [{ id: "50-words", label: "50 words" }, { id: "100-words", label: "100 words" }, { id: "200-words", label: "200 words" }]
        }
      },
      explaining: {
        label: "Explaining",
        instruction: "Explain the topic at a level appropriate for the specified audience.",
        contextLabel: "Topic or concept",
        contextPlaceholder: "What topic or concept should be explained?",
        suggestions: {
          audience: [{ id: "team", label: "My team" }, { id: "new-team-member", label: "A new team member" }, { id: "customers", label: "Customers" }],
          format: [{ id: "email", label: "Email" }, { id: "bullet-points", label: "Bullet points" }, { id: "checklist", label: "Checklist" }, { id: "short-explanation", label: "Short explanation" }],
          tone: [{ id: "friendly", label: "Friendly" }, { id: "professional", label: "Professional" }, { id: "conversational", label: "Conversational" }],
          length: [{ id: "50-words", label: "50 words" }, { id: "100-words", label: "100 words" }, { id: "200-words", label: "200 words" }]
        }
      },
      planning: {
        label: "Planning",
        instruction: "Create actionable, logically ordered steps based on the user's goal and constraints.",
        contextLabel: "Goal and constraints",
        contextPlaceholder: "Describe the goal and any constraints or deadlines.",
        suggestions: {
          audience: [{ id: "myself", label: "Myself" }, { id: "team", label: "My team" }, { id: "project-group", label: "A project group" }],
          format: [{ id: "step-by-step-plan", label: "Step-by-step plan" }, { id: "timeline", label: "Timeline" }, { id: "checklist", label: "Checklist" }],
          tone: [{ id: "practical", label: "Practical" }, { id: "professional", label: "Professional" }, { id: "encouraging", label: "Encouraging" }],
          length: [{ id: "brief", label: "Brief" }, { id: "detailed", label: "Detailed" }, { id: "around-100-words", label: "Around 100 words" }]
        }
      },
      brainstorming: {
        label: "Brainstorming",
        instruction: "Generate distinct, relevant ideas and organize them clearly.",
        contextLabel: "Topic or challenge",
        contextPlaceholder: "What topic, opportunity, or challenge should we explore?",
        suggestions: {
          audience: [{ id: "team", label: "My team" }, { id: "customers", label: "Customers" }, { id: "general-audience", label: "A general audience" }],
          format: [{ id: "list-of-ideas", label: "List of ideas" }, { id: "grouped-themes", label: "Grouped themes" }, { id: "pros-and-cons", label: "Pros and cons" }],
          tone: [{ id: "creative", label: "Creative" }, { id: "playful", label: "Playful" }, { id: "practical", label: "Practical" }],
          length: [{ id: "5-ideas", label: "5 ideas" }, { id: "10-ideas", label: "10 ideas" }, { id: "15-ideas", label: "15 ideas" }]
        }
      },
      organizing: {
        label: "Organizing",
        instruction: "Structure supplied information while preserving its original meaning.",
        contextLabel: "Information to organize",
        contextPlaceholder: "Paste or describe the information you want organized.",
        suggestions: {
          audience: [{ id: "myself", label: "Myself" }, { id: "team", label: "My team" }, { id: "project-group", label: "A project group" }],
          format: [{ id: "table", label: "Table" }, { id: "bullet-points", label: "Bullet points" }, { id: "checklist", label: "Checklist" }],
          tone: [{ id: "clear", label: "Clear" }, { id: "concise", label: "Concise" }, { id: "professional", label: "Professional" }],
          length: [{ id: "brief", label: "Brief" }, { id: "detailed", label: "Detailed" }, { id: "around-100-words", label: "Around 100 words" }]
        }
      },
      other: {
        label: "Other",
        instruction: "Use the user's task description as the primary instruction and complete that task.",
        contextLabel: "Task description",
        contextPlaceholder: "Describe the task you want completed.",
        suggestions: {
          audience: [{ id: "myself", label: "Myself" }, { id: "team", label: "My team" }, { id: "customers", label: "Customers" }],
          format: [{ id: "bullet-points", label: "Bullet points" }, { id: "email", label: "Email" }, { id: "short-explanation", label: "Short explanation" }],
          tone: [{ id: "friendly", label: "Friendly" }, { id: "professional", label: "Professional" }, { id: "conversational", label: "Conversational" }],
          length: [{ id: "brief", label: "Brief" }, { id: "around-100-words", label: "Around 100 words" }, { id: "detailed", label: "Detailed" }]
        }
      }
    }
  },
  tr: {
    ui: {
      title: "Basit Prompt Oluşturucu",
      description: "Saniyeler içinde daha iyi ChatGPT promptları oluşturun. Bir görev seçin, ayrıntıları ekleyin, yanıtı özelleştirin ve kullanıma hazır promptunuzu kopyalayın.",
      taskHeading: "Bir görev seçin",
      taskGroupLabel: "Görev kategorisi",
      detailsHeading: "Ayrıntıları ekleyin",
      detailsDescription: "Ne yapmak istediğinizi açıklayın; ardından hedef kitleyi ve yanıt tercihlerinizi ekleyin.",
      promptLabel: "Oluşturulan prompt",
      copyButton: "Promptu kopyala",
      languageGroupLabel: "Dil",
      englishLanguage: "İngilizce",
      turkishLanguage: "Türkçe",
      fields: {
        context: { label: "Ne yapmak istiyorsunuz?", placeholder: "" },
        audience: { label: "Hedef kitle", placeholder: "ör. müşteriler" },
        format: { label: "Biçim", placeholder: "ör. kısa bir açıklama" },
        tone: { label: "Ton", placeholder: "ör. profesyonel" },
        length: { label: "Uzunluk", placeholder: "ör. yaklaşık 100 kelime" }
      },
      suggestionsLabel: "{label} önerileri"
    },
    prompt: {
      audience: "Hedef kitle",
      preferencesHeading: "Yanıt tercihleri:",
      format: "Biçim",
      tone: "Ton",
      length: "Uzunluk",
      clarification: "Yalnızca önemli bir bilgi eksikse kısa bir netleştirme sorusu sor. Bilgi, bağlam veya kısıt uydurma."
    },
    messages: {
      copySuccess: "Prompt panoya kopyalandı.",
      copyError: "Kopyalama başarısız oldu. Prompt'u seçip elle kopyalayın."
    },
    tasks: {
      drafting: {
        label: "Metin Yazma",
        instruction: "Verilen yönergeye göre yeni bir içerik yaz.",
        contextLabel: "İçerik yönergesi",
        contextPlaceholder: "Ne yazılmasını istediğinizi ve önemli ayrıntıları belirtin.",
        suggestions: {
          audience: [{ id: "team", label: "Ekibim" }, { id: "new-team-member", label: "Yeni bir ekip üyesi" }, { id: "customers", label: "Müşteriler" }],
          format: [{ id: "email", label: "E-posta" }, { id: "announcement", label: "Duyuru" }, { id: "message", label: "Mesaj" }],
          tone: [{ id: "friendly", label: "Samimi" }, { id: "professional", label: "Profesyonel" }, { id: "conversational", label: "Günlük ve doğal" }],
          length: [{ id: "50-words", label: "50 kelime" }, { id: "100-words", label: "100 kelime" }, { id: "200-words", label: "200 kelime" }]
        }
      },
      summarizing: {
        label: "Özetleme",
        instruction: "Verilen kaynak içeriği önemli bilgileri koruyarak özetle. Kaynakta olmayan bilgi ekleme.",
        contextLabel: "Kaynak içerik veya özetleme amacı",
        contextPlaceholder: "Özetlenecek içeriği yapıştırın veya neyin özetlenmesi gerektiğini açıklayın.",
        suggestions: {
          audience: [{ id: "team", label: "Ekibim" }, { id: "executives", label: "Yöneticiler" }, { id: "general-audience", label: "Genel okuyucu" }],
          format: [{ id: "bullet-points", label: "Madde işaretleri" }, { id: "short-paragraph", label: "Kısa paragraf" }, { id: "key-takeaways", label: "Önemli noktalar" }],
          tone: [{ id: "clear", label: "Açık ve anlaşılır" }, { id: "professional", label: "Profesyonel" }, { id: "simple", label: "Sade" }],
          length: [{ id: "50-words", label: "50 kelime" }, { id: "100-words", label: "100 kelime" }, { id: "200-words", label: "200 kelime" }]
        }
      },
      explaining: {
        label: "Açıklama",
        instruction: "Konuyu, belirtilen hedef kitlenin düzeyine uygun biçimde açıkla.",
        contextLabel: "Konu veya kavram",
        contextPlaceholder: "Hangi konu veya kavram açıklanmalı?",
        suggestions: {
          audience: [{ id: "team", label: "Ekibim" }, { id: "new-team-member", label: "Yeni bir ekip üyesi" }, { id: "customers", label: "Müşteriler" }],
          format: [{ id: "email", label: "E-posta" }, { id: "bullet-points", label: "Madde işaretleri" }, { id: "checklist", label: "Kontrol listesi" }, { id: "short-explanation", label: "Kısa açıklama" }],
          tone: [{ id: "friendly", label: "Samimi" }, { id: "professional", label: "Profesyonel" }, { id: "conversational", label: "Günlük ve doğal" }],
          length: [{ id: "50-words", label: "50 kelime" }, { id: "100-words", label: "100 kelime" }, { id: "200-words", label: "200 kelime" }]
        }
      },
      planning: {
        label: "Planlama",
        instruction: "Kullanıcının hedefine ve kısıtlarına göre uygulanabilir, mantıklı sıraya konmuş adımlar oluştur.",
        contextLabel: "Hedef ve kısıtlar",
        contextPlaceholder: "Hedefi, varsa kısıtları ve son tarihleri açıklayın.",
        suggestions: {
          audience: [{ id: "myself", label: "Kendim" }, { id: "team", label: "Ekibim" }, { id: "project-group", label: "Proje grubu" }],
          format: [{ id: "step-by-step-plan", label: "Adım adım plan" }, { id: "timeline", label: "Zaman çizelgesi" }, { id: "checklist", label: "Kontrol listesi" }],
          tone: [{ id: "practical", label: "Uygulamaya dönük" }, { id: "professional", label: "Profesyonel" }, { id: "encouraging", label: "Teşvik edici" }],
          length: [{ id: "brief", label: "Kısa" }, { id: "detailed", label: "Ayrıntılı" }, { id: "around-100-words", label: "Yaklaşık 100 kelime" }]
        }
      },
      brainstorming: {
        label: "Fikir Üretme",
        instruction: "Birbirinden farklı ve konuyla ilgili fikirler üret, ardından bunları anlaşılır biçimde düzenle.",
        contextLabel: "Konu veya sorun",
        contextPlaceholder: "Hangi konuyu, fırsatı veya sorunu ele alalım?",
        suggestions: {
          audience: [{ id: "team", label: "Ekibim" }, { id: "customers", label: "Müşteriler" }, { id: "general-audience", label: "Genel okuyucu" }],
          format: [{ id: "list-of-ideas", label: "Fikir listesi" }, { id: "grouped-themes", label: "Temalara göre gruplar" }, { id: "pros-and-cons", label: "Artılar ve eksiler" }],
          tone: [{ id: "creative", label: "Yaratıcı" }, { id: "playful", label: "Eğlenceli" }, { id: "practical", label: "Uygulamaya dönük" }],
          length: [{ id: "5-ideas", label: "5 fikir" }, { id: "10-ideas", label: "10 fikir" }, { id: "15-ideas", label: "15 fikir" }]
        }
      },
      organizing: {
        label: "Düzenleme",
        instruction: "Verilen bilgileri özgün anlamlarını koruyarak düzenle.",
        contextLabel: "Düzenlenecek bilgiler",
        contextPlaceholder: "Düzenlemek istediğiniz bilgileri yapıştırın veya açıklayın.",
        suggestions: {
          audience: [{ id: "myself", label: "Kendim" }, { id: "team", label: "Ekibim" }, { id: "project-group", label: "Proje grubu" }],
          format: [{ id: "table", label: "Tablo" }, { id: "bullet-points", label: "Madde işaretleri" }, { id: "checklist", label: "Kontrol listesi" }],
          tone: [{ id: "clear", label: "Açık ve anlaşılır" }, { id: "concise", label: "Öz" }, { id: "professional", label: "Profesyonel" }],
          length: [{ id: "brief", label: "Kısa" }, { id: "detailed", label: "Ayrıntılı" }, { id: "around-100-words", label: "Yaklaşık 100 kelime" }]
        }
      },
      other: {
        label: "Diğer",
        instruction: "Kullanıcının görev açıklamasını temel yönerge olarak al ve görevi yerine getir.",
        contextLabel: "Görev açıklaması",
        contextPlaceholder: "Yapılmasını istediğiniz görevi açıklayın.",
        suggestions: {
          audience: [{ id: "myself", label: "Kendim" }, { id: "team", label: "Ekibim" }, { id: "customers", label: "Müşteriler" }],
          format: [{ id: "bullet-points", label: "Madde işaretleri" }, { id: "email", label: "E-posta" }, { id: "short-explanation", label: "Kısa açıklama" }],
          tone: [{ id: "friendly", label: "Samimi" }, { id: "professional", label: "Profesyonel" }, { id: "conversational", label: "Günlük ve doğal" }],
          length: [{ id: "brief", label: "Kısa" }, { id: "around-100-words", label: "Yaklaşık 100 kelime" }, { id: "detailed", label: "Ayrıntılı" }]
        }
      }
    }
  }
};
