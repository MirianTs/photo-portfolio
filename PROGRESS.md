# PROGRESS — ფოტო პორტფოლიო (my-site → MirianTs/photo-portfolio)

## გაკეთდა
- 2026-07 (git-ის ისტორიიდან): Vite საიტი: navbar, hero, masonry გალერეა კატეგორიებით, about, contact; მუქი იისფერი დიზაინი; Supabase-ზე ფოტოების ადმინ პანელი; SEO (title/meta, Search Console); ფართო ეკრანების layout; favicon და logo პორტრეტის ფოტოთი.
- 2026-07-26: GitHub Actions ყოველდღიური ავტომატური commit („chore: daily activity update“), contribution graph-ისთვის.
- 2026-11-12 (SkillLAB): 40 მცირე გაუმჯობესება: README (გაშვება, Supabase, deploy, სტრუქტურა), meta თეგები, accessibility (alt/aria, reduced motion), .gitignore, ადმინში წაშლის შეცდომის დამუშავება, schema-ში position-ის ინდექსი. build გადის.
- 2026-11-13 (SkillLAB): კიდევ 40 გაუმჯობესება: lightbox-ის ფოკუსი/scroll lock, მობილური მენიუ (Escape, გარეთ დაჭერა), main/section landmark-ები, reduced motion, ადმინში ატვირთვის/წაშლის/კატეგორიის შეცდომების დამუშავება, Supabase-ის გარეშე ცარიელი გვერდის ნაცვლად შეცდომა, CI-ში lint. lint და build გადის.
- 2026-11-14 (SkillLAB): კიდევ ~47 გაუმჯობესება: ადმინში ქსელის შეცდომების დამუშავება (ჩატვირთვა/წაშლა/კატეგორია/რიგი/გასვლა), drag-and-drop Firefox-ში, მხოლოდ შეცვლილი პოზიციების შენახვა, lightbox-ის ფოკუსი და მეზობელი ფოტოების წინასწარ ჩატვირთვა, მობილური მენიუს გაუმჯობესება, schema.sql ხელახლა გაშვებადი, unit ტესტები (npm test) და CI-ში Node 22, ტესტები, npm cache. lint, ტესტები და build გადის.
- 2026-11-20 (NucBox_M8): 8 მცირე გაუმჯობესება: კლავიატურის ფოკუსის ხილული რგოლი, lightbox-ში ისრები იმალება ერთ ფოტოზე, ადმინის ტაბის სათაური, ადმინის შეცდომების accessibility (role=alert, ატვირთვის სექციის სახელი), daily workflow-ის timeout, og:locale. lint, ტესტები და build გადის.
- 2026-12-08 (ASUS): 6 მცირე გაუმჯობესება: .editorconfig, .gitattributes, გამკაცრებული .gitignore, .nvmrc (Node 22), ახალი ტესტი storagePath-ზე, README-ში Contributing სექცია. lint, ტესტები და build გადის.

## დარჩა

## გადაწყვეტილებები
- ფოტოები Supabase-ში ინახება და ადმინ პანელიდან იცვლება (გასაღებები აქ არ იწერება).

## ღია პრობლემები
- 2026-11-12 (SkillLAB): About/Contact/Hero-ში ჯერ კიდევ placeholder ტექსტია (you@example.com, Behance ბმული „#“) — მფლობელმა უნდა ჩაწეროს.
- 2026-11-12 (SkillLAB): schema.sql-ის ინდექსი Supabase-ში ხელით უნდა გაეშვას.
