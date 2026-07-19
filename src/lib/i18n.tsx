import { createContext, useContext, useState, ReactNode } from 'react';

export type LanguageCode = 'en' | 'es' | 'de' | 'fr' | 'ru' | 'it' | 'pt' | 'tr';

const LANGUAGE_KEY = 'duotrace_language';

type Dict = Record<string, string>;

const translations: Record<LanguageCode, Dict> = {
  en: {
    'common.home': 'Home',
    'common.settings': 'Settings',
    'common.goHome': 'Go to home',

    'settings.title': 'Settings',
    'settings.selectLanguage': 'Select language',
    'settings.sound': 'Sound',
    'settings.music': 'Music',
    'settings.done': 'DONE',

    'home.playGame': 'PLAY GAME',
    'home.settings': 'SETTINGS',

    'levelSelect.title': 'Levels',
    'levelSelect.levelLabel': 'LEVEL',

    'game.level': 'Level {id}',

    'gameControls.resume': 'RESUME',
    'gameControls.pause': 'PAUSE',
    'gameControls.resumeAria': 'Resume',
    'gameControls.pauseAria': 'Pause',
    'gameControls.reset': 'RESET',
    'gameControls.resetAria': 'Reset',
    'gameControls.hint': 'HINT',
    'gameControls.hintAria': 'Hint, {count} remaining',

    'gameStats.time': 'TIME',
    'gameStats.moves': 'MOVES',
    'gameStats.segment': 'SEGMENT',

    'victory.title': 'Level Completed',
    'victory.nextLevel': 'NEXT LEVEL',

    'levelFailed.title': 'Level Failed',
    'levelFailed.restartLevel': 'RESTART LEVEL',

    'stuck.title': 'No Moves Left',
    'stuck.subtitle': "You're stuck — no more paths available from here.",
    'stuck.undoLastMove': 'UNDO LAST MOVE',

    'rules.title': 'Rules',
    'rules.slide1Title': 'Start at any node',
    'rules.slide1Body': 'Click a node to begin your journey.',
    'rules.next': 'NEXT',
    'rules.slide2Title': 'Visit every segment twice',
    'rules.slide2Body': 'Click adjacent nodes to trace the connecting segment. Every segment must be visited exactly twice - once going out, once coming back.',
    'rules.startGame': 'START GAME',

    'howToPlay.title': 'How to Play',
    'howToPlay.subtitle': 'Duo Trace is a node-and-segment puzzle game.',
    'howToPlay.step1Title': 'Start at the marked node',
    'howToPlay.step1Desc': 'Click the highlighted start node (marked with a lock icon) to begin your journey.',
    'howToPlay.step2Title': 'Visit every node twice',
    'howToPlay.step2Desc': 'Click adjacent nodes to trace the connecting segment. Every node must be visited exactly twice — once going out, once coming back. Each segment has to be traced twice, so plan your route carefully!',
    'howToPlay.step3Title': 'Undo & Reset',
    'howToPlay.step3Desc': 'Made a mistake? Use UNDO to step back or RESET to start the level over from the beginning.',
    'howToPlay.step4Title': 'Use hints wisely',
    'howToPlay.step4Desc': 'You have 3 hints per level. Each hint reveals the next optimal move. Use them sparingly!',
    'howToPlay.step5Title': 'Complete the puzzle',
    'howToPlay.step5Desc': 'Trace all segments without getting stuck. Find the Eulerian path to solve the puzzle!',
    'howToPlay.gotIt': 'GOT IT!',

    'countdown.beatTheTime': 'Beat the time',
    'lockedIntro.title': 'Locked segment',
    'lockedIntro.description': 'You can’t visit this segment',

    'gameBoard.clickToStart': 'Click start node to begin',
    'gameBoard.clickAnyToStart': 'Click any node to begin',
    'gameBoard.solved': 'SOLVED!',
  },
  es: {
    'common.home': 'Inicio',
    'common.settings': 'Ajustes',
    'common.goHome': 'Ir al inicio',

    'settings.title': 'Ajustes',
    'settings.selectLanguage': 'Selecciona el idioma',
    'settings.sound': 'Sonido',
    'settings.music': 'Música',
    'settings.done': 'LISTO',

    'home.playGame': 'JUGAR',
    'home.settings': 'AJUSTES',

    'levelSelect.title': 'Niveles',
    'levelSelect.levelLabel': 'NIVEL',

    'game.level': 'Nivel {id}',

    'gameControls.resume': 'REANUDAR',
    'gameControls.pause': 'PAUSA',
    'gameControls.resumeAria': 'Reanudar',
    'gameControls.pauseAria': 'Pausar',
    'gameControls.reset': 'REINICIAR',
    'gameControls.resetAria': 'Reiniciar',
    'gameControls.hint': 'PISTA',
    'gameControls.hintAria': 'Pista, quedan {count}',

    'gameStats.time': 'TIEMPO',
    'gameStats.moves': 'MOVIMIENTOS',
    'gameStats.segment': 'SEGMENTO',

    'victory.title': 'Nivel completado',
    'victory.nextLevel': 'SIGUIENTE NIVEL',

    'levelFailed.title': 'Nivel fallido',
    'levelFailed.restartLevel': 'REINICIAR NIVEL',

    'stuck.title': 'Sin movimientos',
    'stuck.subtitle': 'Estás atascado: no hay más caminos disponibles desde aquí.',
    'stuck.undoLastMove': 'DESHACER ÚLTIMO MOVIMIENTO',

    'rules.title': 'Reglas',
    'rules.slide1Title': 'Empieza en cualquier nodo',
    'rules.slide1Body': 'Haz clic en un nodo para comenzar tu recorrido.',
    'rules.next': 'SIGUIENTE',
    'rules.slide2Title': 'Visita cada segmento dos veces',
    'rules.slide2Body': 'Haz clic en los nodos adyacentes para trazar el segmento que los conecta. Cada segmento debe visitarse exactamente dos veces: una de ida y otra de vuelta.',
    'rules.startGame': 'EMPEZAR JUEGO',

    'howToPlay.title': 'Cómo jugar',
    'howToPlay.subtitle': 'Duo Trace es un juego de rompecabezas de nodos y segmentos.',
    'howToPlay.step1Title': 'Empieza en el nodo marcado',
    'howToPlay.step1Desc': 'Haz clic en el nodo de inicio resaltado (marcado con un candado) para comenzar tu recorrido.',
    'howToPlay.step2Title': 'Visita cada nodo dos veces',
    'howToPlay.step2Desc': 'Haz clic en los nodos adyacentes para trazar el segmento que los conecta. Cada nodo debe visitarse exactamente dos veces: una de ida y otra de vuelta. Cada segmento debe trazarse dos veces, ¡así que planifica bien tu ruta!',
    'howToPlay.step3Title': 'Deshacer y reiniciar',
    'howToPlay.step3Desc': '¿Te equivocaste? Usa DESHACER para retroceder un paso o REINICIAR para empezar el nivel desde el principio.',
    'howToPlay.step4Title': 'Usa las pistas con inteligencia',
    'howToPlay.step4Desc': 'Tienes 3 pistas por nivel. Cada pista revela el siguiente movimiento óptimo. ¡Úsalas con moderación!',
    'howToPlay.step5Title': 'Completa el rompecabezas',
    'howToPlay.step5Desc': 'Traza todos los segmentos sin quedarte atascado. ¡Encuentra el camino euleriano para resolver el rompecabezas!',
    'howToPlay.gotIt': '¡ENTENDIDO!',

    'countdown.beatTheTime': 'Vence al tiempo',
    'lockedIntro.title': 'Segmento bloqueado',
    'lockedIntro.description': 'No puedes visitar este segmento',

    'gameBoard.clickToStart': 'Haz clic en el nodo de inicio para comenzar',
    'gameBoard.clickAnyToStart': 'Haz clic en cualquier nodo para comenzar',
    'gameBoard.solved': '¡RESUELTO!',
  },
  de: {
    'common.home': 'Start',
    'common.settings': 'Einstellungen',
    'common.goHome': 'Zur Startseite',

    'settings.title': 'Einstellungen',
    'settings.selectLanguage': 'Sprache wählen',
    'settings.sound': 'Ton',
    'settings.music': 'Musik',
    'settings.done': 'FERTIG',

    'home.playGame': 'SPIEL STARTEN',
    'home.settings': 'EINSTELLUNGEN',

    'levelSelect.title': 'Level',
    'levelSelect.levelLabel': 'LEVEL',

    'game.level': 'Level {id}',

    'gameControls.resume': 'FORTSETZEN',
    'gameControls.pause': 'PAUSE',
    'gameControls.resumeAria': 'Fortsetzen',
    'gameControls.pauseAria': 'Pausieren',
    'gameControls.reset': 'ZURÜCKSETZEN',
    'gameControls.resetAria': 'Zurücksetzen',
    'gameControls.hint': 'TIPP',
    'gameControls.hintAria': 'Tipp, noch {count} übrig',

    'gameStats.time': 'ZEIT',
    'gameStats.moves': 'ZÜGE',
    'gameStats.segment': 'SEGMENT',

    'victory.title': 'Level geschafft',
    'victory.nextLevel': 'NÄCHSTES LEVEL',

    'levelFailed.title': 'Level gescheitert',
    'levelFailed.restartLevel': 'LEVEL NEU STARTEN',

    'stuck.title': 'Keine Züge mehr',
    'stuck.subtitle': 'Du steckst fest — von hier aus gibt es keine weiteren Wege.',
    'stuck.undoLastMove': 'LETZTEN ZUG RÜCKGÄNGIG MACHEN',

    'rules.title': 'Regeln',
    'rules.slide1Title': 'Starte an einem beliebigen Knoten',
    'rules.slide1Body': 'Klicke auf einen Knoten, um deine Reise zu beginnen.',
    'rules.next': 'WEITER',
    'rules.slide2Title': 'Besuche jedes Segment zweimal',
    'rules.slide2Body': 'Klicke auf benachbarte Knoten, um das verbindende Segment nachzuzeichnen. Jedes Segment muss genau zweimal besucht werden — einmal hin, einmal zurück.',
    'rules.startGame': 'SPIEL STARTEN',

    'howToPlay.title': 'So wird gespielt',
    'howToPlay.subtitle': 'Duo Trace ist ein Knoten-und-Segment-Puzzle.',
    'howToPlay.step1Title': 'Starte am markierten Knoten',
    'howToPlay.step1Desc': 'Klicke auf den hervorgehobenen Startknoten (mit einem Schloss-Symbol markiert), um deine Reise zu beginnen.',
    'howToPlay.step2Title': 'Besuche jeden Knoten zweimal',
    'howToPlay.step2Desc': 'Klicke auf benachbarte Knoten, um das verbindende Segment nachzuzeichnen. Jeder Knoten muss genau zweimal besucht werden — einmal hin, einmal zurück. Jedes Segment muss zweimal nachgezeichnet werden, plane deine Route also sorgfältig!',
    'howToPlay.step3Title': 'Rückgängig & Zurücksetzen',
    'howToPlay.step3Desc': 'Einen Fehler gemacht? Nutze RÜCKGÄNGIG, um einen Schritt zurückzugehen, oder ZURÜCKSETZEN, um das Level von vorn zu beginnen.',
    'howToPlay.step4Title': 'Setze Tipps klug ein',
    'howToPlay.step4Desc': 'Du hast 3 Tipps pro Level. Jeder Tipp zeigt den nächsten optimalen Zug. Setze sie sparsam ein!',
    'howToPlay.step5Title': 'Löse das Rätsel',
    'howToPlay.step5Desc': 'Zeichne alle Segmente nach, ohne stecken zu bleiben. Finde den Eulerpfad, um das Rätsel zu lösen!',
    'howToPlay.gotIt': 'VERSTANDEN!',

    'countdown.beatTheTime': 'Schlag die Zeit',
    'lockedIntro.title': 'Gesperrtes Segment',
    'lockedIntro.description': 'Du kannst dieses Segment nicht betreten',

    'gameBoard.clickToStart': 'Klicke auf den Startknoten, um zu beginnen',
    'gameBoard.clickAnyToStart': 'Klicke auf einen beliebigen Knoten, um zu beginnen',
    'gameBoard.solved': 'GELÖST!',
  },
  fr: {
    'common.home': 'Accueil',
    'common.settings': 'Paramètres',
    'common.goHome': "Retour à l'accueil",

    'settings.title': 'Paramètres',
    'settings.selectLanguage': 'Choisir la langue',
    'settings.sound': 'Son',
    'settings.music': 'Musique',
    'settings.done': 'TERMINÉ',

    'home.playGame': 'JOUER',
    'home.settings': 'PARAMÈTRES',

    'levelSelect.title': 'Niveaux',
    'levelSelect.levelLabel': 'NIVEAU',

    'game.level': 'Niveau {id}',

    'gameControls.resume': 'REPRENDRE',
    'gameControls.pause': 'PAUSE',
    'gameControls.resumeAria': 'Reprendre',
    'gameControls.pauseAria': 'Mettre en pause',
    'gameControls.reset': 'RÉINITIALISER',
    'gameControls.resetAria': 'Réinitialiser',
    'gameControls.hint': 'INDICE',
    'gameControls.hintAria': 'Indice, {count} restants',

    'gameStats.time': 'TEMPS',
    'gameStats.moves': 'COUPS',
    'gameStats.segment': 'SEGMENT',

    'victory.title': 'Niveau terminé',
    'victory.nextLevel': 'NIVEAU SUIVANT',

    'levelFailed.title': 'Niveau échoué',
    'levelFailed.restartLevel': 'RECOMMENCER LE NIVEAU',

    'stuck.title': 'Plus aucun coup possible',
    'stuck.subtitle': "Vous êtes bloqué — aucun chemin disponible à partir d'ici.",
    'stuck.undoLastMove': 'ANNULER LE DERNIER COUP',

    'rules.title': 'Règles',
    'rules.slide1Title': "Commencez à n'importe quel nœud",
    'rules.slide1Body': 'Cliquez sur un nœud pour commencer votre parcours.',
    'rules.next': 'SUIVANT',
    'rules.slide2Title': 'Visitez chaque segment deux fois',
    'rules.slide2Body': "Cliquez sur les nœuds adjacents pour tracer le segment qui les relie. Chaque segment doit être visité exactement deux fois : une fois à l'aller, une fois au retour.",
    'rules.startGame': 'COMMENCER',

    'howToPlay.title': 'Comment jouer',
    'howToPlay.subtitle': 'Duo Trace est un jeu de puzzle à base de nœuds et de segments.',
    'howToPlay.step1Title': 'Commencez au nœud marqué',
    'howToPlay.step1Desc': "Cliquez sur le nœud de départ surligné (marqué d'un cadenas) pour commencer votre parcours.",
    'howToPlay.step2Title': 'Visitez chaque nœud deux fois',
    'howToPlay.step2Desc': "Cliquez sur les nœuds adjacents pour tracer le segment qui les relie. Chaque nœud doit être visité exactement deux fois — une fois à l'aller, une fois au retour. Chaque segment doit être tracé deux fois, alors planifiez bien votre itinéraire !",
    'howToPlay.step3Title': 'Annuler et réinitialiser',
    'howToPlay.step3Desc': 'Une erreur ? Utilisez ANNULER pour revenir en arrière ou RÉINITIALISER pour recommencer le niveau depuis le début.',
    'howToPlay.step4Title': 'Utilisez les indices avec sagesse',
    'howToPlay.step4Desc': 'Vous avez 3 indices par niveau. Chaque indice révèle le prochain coup optimal. Utilisez-les avec parcimonie !',
    'howToPlay.step5Title': 'Terminez le puzzle',
    'howToPlay.step5Desc': 'Tracez tous les segments sans vous retrouver bloqué. Trouvez le chemin eulérien pour résoudre le puzzle !',
    'howToPlay.gotIt': 'COMPRIS !',

    'countdown.beatTheTime': 'Battez le temps',
    'lockedIntro.title': 'Segment verrouillé',
    'lockedIntro.description': 'Vous ne pouvez pas emprunter ce segment',

    'gameBoard.clickToStart': 'Cliquez sur le nœud de départ pour commencer',
    'gameBoard.clickAnyToStart': 'Cliquez sur n\'importe quel nœud pour commencer',
    'gameBoard.solved': 'RÉSOLU !',
  },
  ru: {
    'common.home': 'Главная',
    'common.settings': 'Настройки',
    'common.goHome': 'На главную',

    'settings.title': 'Настройки',
    'settings.selectLanguage': 'Выберите язык',
    'settings.sound': 'Звук',
    'settings.music': 'Музыка',
    'settings.done': 'ГОТОВО',

    'home.playGame': 'ИГРАТЬ',
    'home.settings': 'НАСТРОЙКИ',

    'levelSelect.title': 'Уровни',
    'levelSelect.levelLabel': 'УРОВЕНЬ',

    'game.level': 'Уровень {id}',

    'gameControls.resume': 'ПРОДОЛЖИТЬ',
    'gameControls.pause': 'ПАУЗА',
    'gameControls.resumeAria': 'Продолжить',
    'gameControls.pauseAria': 'Пауза',
    'gameControls.reset': 'СБРОС',
    'gameControls.resetAria': 'Сбросить',
    'gameControls.hint': 'ПОДСКАЗКА',
    'gameControls.hintAria': 'Подсказка, осталось {count}',

    'gameStats.time': 'ВРЕМЯ',
    'gameStats.moves': 'ХОДЫ',
    'gameStats.segment': 'СЕГМЕНТ',

    'victory.title': 'Уровень пройден',
    'victory.nextLevel': 'СЛЕДУЮЩИЙ УРОВЕНЬ',

    'levelFailed.title': 'Уровень провален',
    'levelFailed.restartLevel': 'ПЕРЕЗАПУСТИТЬ УРОВЕНЬ',

    'stuck.title': 'Нет доступных ходов',
    'stuck.subtitle': 'Вы застряли — отсюда больше нет доступных путей.',
    'stuck.undoLastMove': 'ОТМЕНИТЬ ПОСЛЕДНИЙ ХОД',

    'rules.title': 'Правила',
    'rules.slide1Title': 'Начните с любого узла',
    'rules.slide1Body': 'Нажмите на узел, чтобы начать путь.',
    'rules.next': 'ДАЛЕЕ',
    'rules.slide2Title': 'Пройдите каждый сегмент дважды',
    'rules.slide2Body': 'Нажимайте на соседние узлы, чтобы провести соединяющий их сегмент. Каждый сегмент нужно пройти ровно дважды — один раз туда, один раз обратно.',
    'rules.startGame': 'НАЧАТЬ ИГРУ',

    'howToPlay.title': 'Как играть',
    'howToPlay.subtitle': 'Duo Trace — это головоломка с узлами и сегментами.',
    'howToPlay.step1Title': 'Начните с отмеченного узла',
    'howToPlay.step1Desc': 'Нажмите на выделенный стартовый узел (отмечен значком замка), чтобы начать путь.',
    'howToPlay.step2Title': 'Посетите каждый узел дважды',
    'howToPlay.step2Desc': 'Нажимайте на соседние узлы, чтобы провести соединяющий их сегмент. Каждый узел нужно посетить ровно дважды — один раз туда, один раз обратно. Каждый сегмент нужно пройти дважды, так что планируйте маршрут заранее!',
    'howToPlay.step3Title': 'Отмена и сброс',
    'howToPlay.step3Desc': 'Ошиблись? Используйте ОТМЕНУ, чтобы вернуться на шаг назад, или СБРОС, чтобы начать уровень заново.',
    'howToPlay.step4Title': 'Используйте подсказки с умом',
    'howToPlay.step4Desc': 'У вас есть 3 подсказки на уровень. Каждая подсказка показывает следующий оптимальный ход. Используйте их экономно!',
    'howToPlay.step5Title': 'Завершите головоломку',
    'howToPlay.step5Desc': 'Пройдите все сегменты, не застряв. Найдите эйлеров путь, чтобы решить головоломку!',
    'howToPlay.gotIt': 'ПОНЯТНО!',

    'countdown.beatTheTime': 'Обгоните время',
    'lockedIntro.title': 'Заблокированный сегмент',
    'lockedIntro.description': 'Вы не можете пройти по этому сегменту',

    'gameBoard.clickToStart': 'Нажмите на стартовый узел, чтобы начать',
    'gameBoard.clickAnyToStart': 'Нажмите на любой узел, чтобы начать',
    'gameBoard.solved': 'РЕШЕНО!',
  },
  it: {
    'common.home': 'Home',
    'common.settings': 'Impostazioni',
    'common.goHome': 'Vai alla home',

    'settings.title': 'Impostazioni',
    'settings.selectLanguage': 'Seleziona lingua',
    'settings.sound': 'Suono',
    'settings.music': 'Musica',
    'settings.done': 'FATTO',

    'home.playGame': 'GIOCA',
    'home.settings': 'IMPOSTAZIONI',

    'levelSelect.title': 'Livelli',
    'levelSelect.levelLabel': 'LIVELLO',

    'game.level': 'Livello {id}',

    'gameControls.resume': 'RIPRENDI',
    'gameControls.pause': 'PAUSA',
    'gameControls.resumeAria': 'Riprendi',
    'gameControls.pauseAria': 'Metti in pausa',
    'gameControls.reset': 'RESET',
    'gameControls.resetAria': 'Reimposta',
    'gameControls.hint': 'SUGGERIMENTO',
    'gameControls.hintAria': 'Suggerimento, ne restano {count}',

    'gameStats.time': 'TEMPO',
    'gameStats.moves': 'MOSSE',
    'gameStats.segment': 'SEGMENTO',

    'victory.title': 'Livello completato',
    'victory.nextLevel': 'LIVELLO SUCCESSIVO',

    'levelFailed.title': 'Livello fallito',
    'levelFailed.restartLevel': 'RIAVVIA LIVELLO',

    'stuck.title': 'Nessuna mossa disponibile',
    'stuck.subtitle': 'Sei bloccato: da qui non ci sono più percorsi disponibili.',
    'stuck.undoLastMove': 'ANNULLA ULTIMA MOSSA',

    'rules.title': 'Regole',
    'rules.slide1Title': 'Inizia da qualsiasi nodo',
    'rules.slide1Body': 'Clicca su un nodo per iniziare il tuo percorso.',
    'rules.next': 'AVANTI',
    'rules.slide2Title': 'Visita ogni segmento due volte',
    'rules.slide2Body': "Clicca sui nodi adiacenti per tracciare il segmento che li collega. Ogni segmento deve essere visitato esattamente due volte: una all'andata e una al ritorno.",
    'rules.startGame': 'INIZIA PARTITA',

    'howToPlay.title': 'Come giocare',
    'howToPlay.subtitle': 'Duo Trace è un puzzle di nodi e segmenti.',
    'howToPlay.step1Title': 'Inizia dal nodo segnato',
    'howToPlay.step1Desc': "Clicca sul nodo di partenza evidenziato (contrassegnato da un'icona a forma di lucchetto) per iniziare il tuo percorso.",
    'howToPlay.step2Title': 'Visita ogni nodo due volte',
    'howToPlay.step2Desc': "Clicca sui nodi adiacenti per tracciare il segmento che li collega. Ogni nodo deve essere visitato esattamente due volte: una all'andata e una al ritorno. Ogni segmento va tracciato due volte, quindi pianifica bene il percorso!",
    'howToPlay.step3Title': 'Annulla e reimposta',
    'howToPlay.step3Desc': "Hai commesso un errore? Usa ANNULLA per tornare indietro di un passo o RESET per ricominciare il livello da capo.",
    'howToPlay.step4Title': 'Usa i suggerimenti con saggezza',
    'howToPlay.step4Desc': 'Hai 3 suggerimenti per livello. Ogni suggerimento rivela la mossa ottimale successiva. Usali con parsimonia!',
    'howToPlay.step5Title': 'Completa il puzzle',
    'howToPlay.step5Desc': "Traccia tutti i segmenti senza rimanere bloccato. Trova il percorso euleriano per risolvere il puzzle!",
    'howToPlay.gotIt': 'HO CAPITO!',

    'countdown.beatTheTime': 'Batti il tempo',
    'lockedIntro.title': 'Segmento bloccato',
    'lockedIntro.description': 'Non puoi percorrere questo segmento',

    'gameBoard.clickToStart': 'Clicca sul nodo di partenza per iniziare',
    'gameBoard.clickAnyToStart': 'Clicca su un nodo qualsiasi per iniziare',
    'gameBoard.solved': 'RISOLTO!',
  },
  pt: {
    'common.home': 'Início',
    'common.settings': 'Configurações',
    'common.goHome': 'Ir para o início',

    'settings.title': 'Configurações',
    'settings.selectLanguage': 'Selecionar idioma',
    'settings.sound': 'Som',
    'settings.music': 'Música',
    'settings.done': 'PRONTO',

    'home.playGame': 'JOGAR',
    'home.settings': 'CONFIGURAÇÕES',

    'levelSelect.title': 'Níveis',
    'levelSelect.levelLabel': 'NÍVEL',

    'game.level': 'Nível {id}',

    'gameControls.resume': 'RETOMAR',
    'gameControls.pause': 'PAUSAR',
    'gameControls.resumeAria': 'Retomar',
    'gameControls.pauseAria': 'Pausar',
    'gameControls.reset': 'REINICIAR',
    'gameControls.resetAria': 'Reiniciar',
    'gameControls.hint': 'DICA',
    'gameControls.hintAria': 'Dica, restam {count}',

    'gameStats.time': 'TEMPO',
    'gameStats.moves': 'MOVIMENTOS',
    'gameStats.segment': 'SEGMENTO',

    'victory.title': 'Nível concluído',
    'victory.nextLevel': 'PRÓXIMO NÍVEL',

    'levelFailed.title': 'Nível falhou',
    'levelFailed.restartLevel': 'REINICIAR NÍVEL',

    'stuck.title': 'Sem movimentos disponíveis',
    'stuck.subtitle': 'Você está travado — não há mais caminhos disponíveis a partir daqui.',
    'stuck.undoLastMove': 'DESFAZER ÚLTIMO MOVIMENTO',

    'rules.title': 'Regras',
    'rules.slide1Title': 'Comece em qualquer nó',
    'rules.slide1Body': 'Clique em um nó para iniciar seu percurso.',
    'rules.next': 'AVANÇAR',
    'rules.slide2Title': 'Visite cada segmento duas vezes',
    'rules.slide2Body': 'Clique nos nós adjacentes para traçar o segmento que os conecta. Cada segmento deve ser visitado exatamente duas vezes: uma na ida, outra na volta.',
    'rules.startGame': 'COMEÇAR JOGO',

    'howToPlay.title': 'Como jogar',
    'howToPlay.subtitle': 'Duo Trace é um jogo de quebra-cabeça de nós e segmentos.',
    'howToPlay.step1Title': 'Comece no nó marcado',
    'howToPlay.step1Desc': 'Clique no nó inicial destacado (marcado com um ícone de cadeado) para iniciar seu percurso.',
    'howToPlay.step2Title': 'Visite cada nó duas vezes',
    'howToPlay.step2Desc': 'Clique nos nós adjacentes para traçar o segmento que os conecta. Cada nó deve ser visitado exatamente duas vezes — uma na ida, outra na volta. Cada segmento precisa ser traçado duas vezes, então planeje bem sua rota!',
    'howToPlay.step3Title': 'Desfazer e reiniciar',
    'howToPlay.step3Desc': 'Errou? Use DESFAZER para voltar um passo ou REINICIAR para recomeçar o nível do zero.',
    'howToPlay.step4Title': 'Use as dicas com sabedoria',
    'howToPlay.step4Desc': 'Você tem 3 dicas por nível. Cada dica revela o próximo movimento ideal. Use-as com moderação!',
    'howToPlay.step5Title': 'Complete o quebra-cabeça',
    'howToPlay.step5Desc': 'Trace todos os segmentos sem ficar travado. Encontre o caminho euleriano para resolver o quebra-cabeça!',
    'howToPlay.gotIt': 'ENTENDI!',

    'countdown.beatTheTime': 'Vença o tempo',
    'lockedIntro.title': 'Segmento bloqueado',
    'lockedIntro.description': 'Você não pode visitar este segmento',

    'gameBoard.clickToStart': 'Clique no nó inicial para começar',
    'gameBoard.clickAnyToStart': 'Clique em qualquer nó para começar',
    'gameBoard.solved': 'RESOLVIDO!',
  },
  tr: {
    'common.home': 'Ana Sayfa',
    'common.settings': 'Ayarlar',
    'common.goHome': 'Ana sayfaya git',

    'settings.title': 'Ayarlar',
    'settings.selectLanguage': 'Dil seçin',
    'settings.sound': 'Ses',
    'settings.music': 'Müzik',
    'settings.done': 'TAMAM',

    'home.playGame': 'OYNA',
    'home.settings': 'AYARLAR',

    'levelSelect.title': 'Seviyeler',
    'levelSelect.levelLabel': 'SEVİYE',

    'game.level': 'Seviye {id}',

    'gameControls.resume': 'DEVAM ET',
    'gameControls.pause': 'DURAKLAT',
    'gameControls.resumeAria': 'Devam et',
    'gameControls.pauseAria': 'Duraklat',
    'gameControls.reset': 'SIFIRLA',
    'gameControls.resetAria': 'Sıfırla',
    'gameControls.hint': 'İPUCU',
    'gameControls.hintAria': 'İpucu, {count} kaldı',

    'gameStats.time': 'SÜRE',
    'gameStats.moves': 'HAMLE',
    'gameStats.segment': 'SEGMENT',

    'victory.title': 'Seviye Tamamlandı',
    'victory.nextLevel': 'SONRAKİ SEVİYE',

    'levelFailed.title': 'Seviye Başarısız',
    'levelFailed.restartLevel': 'SEVİYEYİ YENİDEN BAŞLAT',

    'stuck.title': 'Hamle Kalmadı',
    'stuck.subtitle': 'Sıkıştınız — buradan gidilecek başka yol yok.',
    'stuck.undoLastMove': 'SON HAMLEYİ GERİ AL',

    'rules.title': 'Kurallar',
    'rules.slide1Title': 'Herhangi bir düğümden başlayın',
    'rules.slide1Body': 'Yolculuğunuza başlamak için bir düğüme tıklayın.',
    'rules.next': 'İLERİ',
    'rules.slide2Title': 'Her segmenti iki kez ziyaret edin',
    'rules.slide2Body': 'Bağlayan segmenti çizmek için komşu düğümlere tıklayın. Her segment tam olarak iki kez ziyaret edilmelidir: biri giderken, biri dönerken.',
    'rules.startGame': 'OYUNU BAŞLAT',

    'howToPlay.title': 'Nasıl Oynanır',
    'howToPlay.subtitle': 'Duo Trace, düğüm ve segment tabanlı bir bulmaca oyunudur.',
    'howToPlay.step1Title': 'İşaretli düğümden başlayın',
    'howToPlay.step1Desc': 'Yolculuğunuza başlamak için vurgulanan başlangıç düğümüne (kilit simgesiyle işaretli) tıklayın.',
    'howToPlay.step2Title': 'Her düğümü iki kez ziyaret edin',
    'howToPlay.step2Desc': 'Bağlayan segmenti çizmek için komşu düğümlere tıklayın. Her düğüm tam olarak iki kez ziyaret edilmelidir — biri giderken, biri dönerken. Her segment iki kez çizilmelidir, bu yüzden rotanızı dikkatli planlayın!',
    'howToPlay.step3Title': 'Geri Al ve Sıfırla',
    'howToPlay.step3Desc': "Hata mı yaptınız? Bir adım geri gitmek için GERİ AL'ı veya seviyeyi baştan başlatmak için SIFIRLA'yı kullanın.",
    'howToPlay.step4Title': 'İpuçlarını akıllıca kullanın',
    'howToPlay.step4Desc': 'Seviye başına 3 ipucunuz var. Her ipucu bir sonraki en iyi hamleyi gösterir. Bunları tutumlu kullanın!',
    'howToPlay.step5Title': 'Bulmacayı tamamlayın',
    'howToPlay.step5Desc': 'Sıkışmadan tüm segmentleri çizin. Bulmacayı çözmek için Euler yolunu bulun!',
    'howToPlay.gotIt': 'ANLADIM!',

    'countdown.beatTheTime': 'Zamanı yen',
    'lockedIntro.title': 'Kilitli segment',
    'lockedIntro.description': 'Bu segmenti ziyaret edemezsiniz',

    'gameBoard.clickToStart': 'Başlamak için başlangıç düğümüne tıklayın',
    'gameBoard.clickAnyToStart': 'Başlamak için herhangi bir düğüme tıklayın',
    'gameBoard.solved': 'ÇÖZÜLDÜ!',
  },
};

function interpolate(str: string, vars?: Record<string, string | number>): string {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (match, key) => (vars[key] !== undefined ? String(vars[key]) : match));
}

function getStoredLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem(LANGUAGE_KEY);
    if (stored && stored in translations) return stored as LanguageCode;
  } catch {
    // ignore
  }
  return 'en';
}

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(getStoredLanguage);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  const t = (key: string, vars?: Record<string, string | number>) => {
    const str = translations[language][key] ?? translations.en[key] ?? key;
    return interpolate(str, vars);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useTranslation must be used within a LanguageProvider');
  return ctx;
}
