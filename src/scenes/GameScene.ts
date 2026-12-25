import Phaser from 'phaser';
import { SCENES, REGISTRY } from '../utils/constants';
import { gameConfig } from '../config/game.config';
import { t } from '../i18n';
import { Player } from '../entities/Player';
import { Heart } from '../entities/Heart';
import { Enemy } from '../entities/Enemy';
import { levels, PlatformData } from '../systems/LevelManager';
import { isMobileDevice } from '../utils/helpers';
import { audioManager } from '../systems/AudioManager';

interface GameData {
  level: number;
}

export class GameScene extends Phaser.Scene {
  private player!: Player;
  private platforms!: Phaser.Physics.Arcade.StaticGroup;
  private movingPlatforms: { sprite: Phaser.Physics.Arcade.Image; data: PlatformData; startX: number }[] = [];
  private hearts: Heart[] = [];
  private enemies: Enemy[] = [];
  private heartsCollected = 0;
  private currentLevel = 1;
  private isLevelComplete = false;
  private hudTexts: { lives: Phaser.GameObjects.Text; hearts: Phaser.GameObjects.Text; level: Phaser.GameObjects.Text } | null = null;
  private backgroundElements: Phaser.GameObjects.GameObject[] = [];

  constructor() {
    super({ key: SCENES.GAME });
  }

  init(data: GameData): void {
    this.currentLevel = data.level || 1;
    this.heartsCollected = 0;
    this.isLevelComplete = false;
    this.movingPlatforms = [];
    this.hearts = [];
    this.enemies = [];
    this.backgroundElements = [];
  }

  create(): void {
    const { width, height } = gameConfig;
