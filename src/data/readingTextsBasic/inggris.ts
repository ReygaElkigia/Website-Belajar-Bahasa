/** Teks bacaan A1–B2 bahasa Inggris, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
Hello! My name is Budi.
I'm from Indonesia.
I live in Surabaya.
I'm a teacher.
Now I'm learning English.
Nice to meet you!`,
  lina: `
Today is Lina's birthday.
She is seven years old.
Her big brother is ten years old.
There are eight friends at her house.
They eat one big cake.
Lina gets three presents.`,
  ani: `
This is my family.
My father is a doctor, and my mother is a teacher.
I have one older brother and one younger sister.
My brother is tall, and my sister is still little.
We have a cat.
Our cat's name is Mochi.
I love my family.`,
  kafe: `
Good afternoon! What would you like?
I'd like a coffee with milk, please.
Hot or iced?
Iced, please. Do you have any bread rolls?
Yes, we have chocolate rolls and cheese rolls.
I'll have a cheese roll, please.
Certainly. Just a moment, please.
Thank you!`,
  jalan: `
Excuse me, where is the station, please?
The station? Just go straight on until the traffic lights.
Then turn right.
Is it far from here?
No, it's about a ten-minute walk.
The station is next to a big bank.
Thank you very much!
You're welcome. Take care!`,
  pasar: `
Every Saturday morning, Mrs Wati goes to the market.
She buys vegetables, fruit and fish.
She thinks tomatoes at the market are cheaper than at the supermarket.
Mrs Wati always asks the price first.
If the price is too high, she bargains politely.
The fruit seller is an old friend of hers, so she often gets a free apple.
Mrs Wati brings her own bag because she doesn't want to use plastic bags.`,
  festival: `
Sinta, have you got any plans this weekend?
Not yet. Why?
There's a music festival in London. How about going together?
That sounds fun! But the tickets are expensive, aren't they?
If we buy them before Friday, we'll get a thirty per cent discount.
OK. Shall we take the train or the bus?
The train is better, because it's faster and we won't get stuck in traffic.
Agreed. I'll book somewhere to stay tonight.
Great! Then I'll buy the tickets.`,
  surat: `
Hi Tika, how are you?
I've been living in London for three months now, and I want to tell you all about it.
At first I felt lonely because I didn't have any friends yet.
The language was also harder than I'd expected.
But now I've joined a photography club, and the members are really friendly.
In my opinion, the best way to learn a language is to talk to local people.
Sometimes I still miss Indonesian food, especially my mum's cooking.
If you have time next month, come and visit me!
I'll take you to all my favourite places.
Love, Maya.`,
  nenek: `
When I was a child, our village didn't have electricity yet.
Every evening, we did our homework by the light of an oil lamp.
I used to walk for an hour to get to school.
We didn't have a television, so we often listened to my grandfather's stories.
Now everything has changed.
My grandchildren go to school by motorbike and study on laptops.
Life is certainly easier now, but people get together less often.
Sometimes I miss those quiet evenings.
That's why I invite the whole family for a meal every Sunday.`,
  medsos: `
Should teenagers under sixteen be banned from using social media?
In my view, yes. Many of my students don't get enough sleep because they're on their phones late into the night.
I understand that concern, but a ban isn't the solution.
We also use social media to study and to keep in touch with our friends.
So, what do you suggest?
Schools should teach students how to use social media wisely.
That's a good idea, as long as parents also keep an eye on things.
So, do you both agree that education is more important than a ban?
Yes, although clear rules are still needed.`,
  iklim: `
This summer has been recorded as the hottest in London for fifty years.
According to experts, one of the causes is the loss of green space in the city centre.
Concrete and asphalt absorb heat during the day and release it at night.
As a result, temperatures in the city centre can be several degrees higher than in the suburbs.
To tackle the problem, the city council plans to plant ten thousand trees over the next three years.
In addition, the roofs of new buildings will have to be covered with plants or painted white.
Some residents have welcomed the plan, but others doubt that it will work.
One shop owner said that new trees would take years to grow.
Researchers agree that even small steps can help if they are taken consistently.
Whether the plan succeeds will only become clear in the next few years.`,
  kerja: `
Last year, a software company in London trialled a four-day working week.
Staff worked eight hours a day from Monday to Thursday, with no cut in pay.
After six months, the results surprised many people.
Productivity did not fall; in fact, it rose slightly.
The number of employees taking sick leave also fell by almost a quarter.
Even so, not all employees felt that they had benefited.
Some teams had to do the same amount of work in less time, so they felt under more pressure.
Management then decided that each team could set its own schedule.
Other companies in the city are now considering a similar system.
However, experts warn that this system is not suitable for every type of job.`,
};

export default texts;
