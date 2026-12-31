begin;
create table public.lab_verbs (
  base text primary key check (base ~ '^[a-z]+$'),
  third_person text not null,
  past text not null,
  participle text not null,
  gerund text not null,
  ru text not null,
  tail text not null,
  present_ru text not null,
  past_ru text not null,
  future_ru text not null,
  published boolean not null default false
);
alter table public.lab_verbs enable row level security;
revoke all on public.lab_verbs from public, anon, authenticated;
grant select on public.lab_verbs to anon, authenticated;
create policy read_published on public.lab_verbs for select
  to anon, authenticated using (published);

-- English Lab: initial vocabulary from frontend/data/dictionary.js
insert into public.lab_verbs
(base,third_person,past,participle,gerund,ru,tail,present_ru,past_ru,future_ru,published)
values
('work', 'works', 'worked', 'worked', 'working', 'работать', 'at home', 'работает дома', 'работала дома', 'будет работать дома', true),
('write', 'writes', 'wrote', 'written', 'writing', 'писать', 'a letter', 'пишет письмо', 'написала письмо', 'напишет письмо', true),
('go', 'goes', 'went', 'gone', 'going', 'идти', 'to school', 'ходит в школу', 'ходила в школу', 'пойдёт в школу', true),
('study', 'studies', 'studied', 'studied', 'studying', 'учиться', 'English', 'изучает английский', 'изучала английский', 'будет изучать английский', true),
('swim', 'swims', 'swam', 'swum', 'swimming', 'плавать', 'in the lake', 'плавает в озере', 'плавала в озере', 'будет плавать в озере', true),
('run', 'runs', 'ran', 'run', 'running', 'бегать', 'in the park', 'бегает в парке', 'бегала в парке', 'будет бегать в парке', true),
('sing', 'sings', 'sang', 'sung', 'singing', 'петь', 'in a choir', 'поёт в хоре', 'пела в хоре', 'будет петь в хоре', true),
('sleep', 'sleeps', 'slept', 'slept', 'sleeping', 'спать', 'well', 'хорошо спит', 'хорошо спала', 'будет хорошо спать', true),
('read', 'reads', 'read', 'read', 'reading', 'читать', 'a book', 'читает книгу', 'прочитала книгу', 'прочитает книгу', true),
('eat', 'eats', 'ate', 'eaten', 'eating', 'есть', 'an apple', 'ест яблоко', 'съела яблоко', 'съест яблоко', true),
('dance', 'dances', 'danced', 'danced', 'dancing', 'танцевать', 'with her friends', 'танцует с друзьями', 'танцевала с друзьями', 'будет танцевать с друзьями', true),
('walk', 'walks', 'walked', 'walked', 'walking', 'гулять', 'in the park', 'гуляет в парке', 'гуляла в парке', 'будет гулять в парке', true),
('cook', 'cooks', 'cooked', 'cooked', 'cooking', 'готовить', 'dinner', 'готовит ужин', 'приготовила ужин', 'приготовит ужин', true),
('play', 'plays', 'played', 'played', 'playing', 'играть', 'tennis', 'играет в теннис', 'играла в теннис', 'будет играть в теннис', true),
('speak', 'speaks', 'spoke', 'spoken', 'speaking', 'говорить', 'to the teacher', 'говорит с учителем', 'поговорила с учителем', 'поговорит с учителем', true),
('ride', 'rides', 'rode', 'ridden', 'riding', 'ездить верхом', 'a horse', 'ездит верхом', 'ездила верхом', 'будет ездить верхом', true),
('say', 'says', 'said', 'said', 'saying', 'сказать, говорить', 'hello', 'здоровается', 'поздоровалась', 'поздоровается', true),
('tell', 'tells', 'told', 'told', 'telling', 'рассказать, сообщить', 'me a story', 'рассказывает мне историю', 'рассказала мне историю', 'расскажет мне историю', true),
('bring', 'brings', 'brought', 'brought', 'bringing', 'приносить, принести', 'coffee here', 'приносит сюда кофе', 'принесла сюда кофе', 'принесёт сюда кофе', true),
('take', 'takes', 'took', 'taken', 'taking', 'брать, взять, отнести', 'lunch to school', 'берёт обед в школу', 'взяла обед в школу', 'возьмёт обед в школу', true),
('make', 'makes', 'made', 'made', 'making', 'делать, создавать', 'breakfast', 'готовит завтрак', 'приготовила завтрак', 'приготовит завтрак', true),
('do', 'does', 'did', 'done', 'doing', 'делать', 'her homework', 'делает уроки', 'сделала уроки', 'сделает уроки', true);
commit;
