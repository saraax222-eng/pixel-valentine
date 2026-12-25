import Phaser from 'phaser';
import { gameConfig } from '../config/game.config';
import { questions } from '../config/questions.config';
import { SCENES } from '../utils/constants';

export class QuizScene extends Phaser.Scene {
  private currentQuestion = 0;
  private locked = false;
  private feedback?: Phaser.GameObjects.Text;

  constructor() {
    super({ key: SCENES.QUIZ });
  }

  create(): void {
    this.currentQuestion = 0;
    this.locked = false;
    this.showQuestion();
  }

  private showQuestion(): void {
    const { width } = gameConfig;
    const cx = width / 2;

    this.children.removeAll(true);
    this.feedback = undefined;

    const bg = this.add.graphics();
    bg.fillGradientStyle(0x1a0a2e, 0x2d1b69, 0x1a0a2e, 0x2d1b69);
    bg.fillRect(0, 0, width, gameConfig.height);

    this.add.text(cx, 65, 'LOVE QUIZ ❤️', {
      fontFamily: gameConfig.ui.fontFamily,
      fontSize: '17px',
      color: '#ff6b9d',
    }).setOrigin(0.5);

    this.add.text(cx, 120, `PREGUNTA ${this.currentQuestion + 1}/${questions.length}`, {
      fontFamily: gameConfig.ui.fontFamily,
      fontSize: '9px',
      color: '#ffffff',
    }).setOrigin(0.5);

    const question = questions[this.currentQuestion];
    this.add.text(cx, 205, question.question, {
      fontFamily: gameConfig.ui.fontFamily,
      fontSize: '10px',
      color: '#ffd700',
      align: 'center',
      wordWrap: { width: width - 55 },
      lineSpacing: 10,
    }).setOrigin(0.5);

    question.answers.forEach((answer, index) => {
      const y = 320 + index * 78;
      const button = this.add.rectangle(cx, y, width - 48, 54, 0x5b267d)
        .setStrokeStyle(2, 0xff6b9d)
        .setInteractive({ useHandCursor: true });

      const label = this.add.text(cx, y, answer, {
        fontFamily: gameConfig.ui.fontFamily,
        fontSize: '9px',
        color: '#ffffff',
        align: 'center',
        wordWrap: { width: width - 80 },
      }).setOrigin(0.5);

      button.on('pointerover', () => button.setFillStyle(0x79369e));
      button.on('pointerout', () => button.setFillStyle(0x5b267d));
      button.on('pointerup', () => this.checkAnswer(index));
      label.setDepth(1);
    });
  }

  private checkAnswer(index: number): void {
    if (this.locked) return;

    const question = questions[this.currentQuestion];
    if (index !== question.correctAnswer) {
      this.showFeedback('¡Casi! Prueba otra vez ❤️', '#ff7777');
      return;
    }

    this.locked = true;
    this.showFeedback('¡Correcto! 💗', '#ffd700');

    this.time.delayedCall(1100, () => {
      this.currentQuestion += 1;
      if (this.currentQuestion < questions.length) {
        this.locked = false;
        this.showQuestion();
      } else {
        this.showFinished();
      }
    });
  }

  private showFeedback(message: string, color: string): void {
    this.feedback?.destroy();
    this.feedback = this.add.text(gameConfig.width / 2, 565, message, {
      fontFamily: gameConfig.ui.fontFamily,
      fontSize: '8px',
      color,
      align: 'center',
      wordWrap: { width: gameConfig.width - 30 },
    }).setOrigin(0.5).setDepth(10);
  }

  private showFinished(): void {
    this.children.removeAll(true);
    const { width, height } = gameConfig;
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a0a2e);

    this.add.text(width / 2, height / 2 - 45, '¡LO HAS CONSEGUIDO! ❤️', {
      fontFamily: gameConfig.ui.fontFamily,
      fontSize: '12px',
      color: '#ff6b9d',
      align: 'center',
      wordWrap: { width: width - 35 },
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 2 + 20, 'Te acuerdas de todo 💗', {
      fontFamily: gameConfig.ui.fontFamily,
      fontSize: '9px',
      color: '#ffd700',
      align: 'center',
    }).setOrigin(0.5);

    this.time.delayedCall(1800, () => {
      this.cameras.main.fadeOut(700, 26, 10, 46);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start(SCENES.VICTORY);
      });
    });
  }
}
