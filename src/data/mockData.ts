import type { Photo, TimelineEvent, LetterContent } from "../types";
import fotoImg from "../assets/foto.jpg";

export const photos: Photo[] = [
  {
    id: "1",
    url: fotoImg,
    caption: "Meu amor, te amo! (desculpa perdi as nossas fotos kkk)",
    date: "",
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: "1",
    iconType: "heart",
    title: "Novembro de 2024",
    description: "Quando vi você chegando, mal pude acreditar no quão linda você era e que realmente estava interessada em mim. Foi exatamente ali que senti que havia encontrado alguém verdadeiramente especial para ter ao meu lado.",
    date: "Nov 2024",
  },
  {
    id: "2",
    iconType: "smile",
    title: "Dezembro de 2024",
    description: "Fomos nos conhecendo, dividindo momentos, e pude perceber um pouco das batalhas que você já havia enfrentado na vida. Mas também vi a mulher incrível, maravilhosa e forte que você é, o que só me fez me apaixonar ainda mais. Levei você para conhecer a minha família e, como era de se esperar, todos adoraram você.",
    date: "Dez 2024",
  },
  {
    id: "3",
    iconType: "message",
    title: "Janeiro 2025",
    description: "No seu aniversário, fiz questão de lhe dar um bolo e fiquei imensamente feliz por poder compartilhar aquele momento tão especial com você. A essa altura, você já havia se tornado alguém essencial na minha vida.",
    date: "Jan 2025",
  },
  {
    id: "4",
    iconType: "rose",
    title: "Fevereiro 2025",
    description: "Enfrentei um dos momentos mais difíceis da minha vida: o desemprego e todas as dificuldades que o acompanharam. Mas, mesmo em meio à tempestade, eu ainda tinha você. Você era o motivo do meu sorriso e a minha luz no fim do túnel. Muitas vezes eu dizia não me sentir feliz, mas a verdadeira felicidade sempre aparecia quando eu olhava para você.",
    date: "Fev 2025",
  },
  {
    id: "5",
    iconType: "trophy",
    title: "Dezembro/Janeiro 2026",
    description: "Você apresentou o TCC da sua residência e celebrou a sua formatura. Meu peito se encheu de um orgulho imenso! Fiquei extremamente feliz por fazer parte dessas datas tão importantes; você brilhava como a estrela mais linda da minha vida, um brilho que eu nunca quero deixar de ver. Logo depois, veio outra grande conquista: o seu carro. Ver a mulher incrível que você é me enchia de admiração a cada dia.",
    date: "Dez 2025 - Jan 2026",
  },
  {
    id: "6",
    iconType: "trophy",
    title: "Maio 2026",
    description: "Você terminou a residência e logo foi aprovada e chamada no concurso da cidade. Pude acompanhar de perto toda a sua dedicação, esforço e garra para conquistar os seus sonhos. Estar ao seu lado e ver tudo isso acontecer fez com que o meu orgulho por você só crescesse, multiplicando ainda mais o amor que sinto.",
    date: "Mai 2026",
  },
  {
    id: "7",
    iconType: "heart",
    title: "12 de Junho 2026",
    description: "Você brilhou novamente e foi aprovada em outro concurso, desta vez em outra cidade. O meu orgulho por você não tem limites! Embora meu coração aperte ao pensar na distância e na possibilidade de estarmos vivendo nossos últimos momentos juntos assim, de perto, quero que saiba que fiz tudo o que estava ao meu alcance para vê-la feliz. Sei que sou falho, mas sempre busquei a sua felicidade com toda a minha alma, porque você merece alguém que a ame infinitamente. Eu te amo muito!",
    date: "Jun 2026",
  }
];

export const letter: LetterContent = {
  greeting: "Meu amor,",
  body: [
    "Preparei essa lembrança com o coração apertado, revivendo tudo o que passamos juntos. Parece que foi ontem que vi essas pernas grossas entrando no meu civic azul de nerd, mas, ao mesmo tempo, sinto como se conhecesse você a vida inteira. Amei profundamente cada segundo ao seu lado. Você trouxe uma cor e uma felicidade únicas para a minha vida.",
    "Peço desculpas pelas minhas falhas, pelas minhas imaturidades e pelos momentos em que não fui o melhor de mim. Jamais quis magoá-la. O meu maior desejo sempre foi, e continua sendo, fazer de você a mulher mais feliz do mundo.",
    "Queria aproveitar este momento para agradecer por cada abraço, cada risada, cada passeio aleatorio e até mesmo por cada autismo kkkk e também pelos desafios que enfrentamos e que nos tornaram ainda mais fortes."
  ],
  closing: "Com todo o meu amor,"
};
