scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    info.changeLifeBy(-1)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    info.changeLifeBy(10)
})
mp.onButtonEvent(mp.MultiplayerButton.A, ControllerButtonEvent.Pressed, function (player2) {
    for (let index = 0; index < 4; index++) {
        info.changeLifeBy(10)
    }
})
info.onLifeZero(function () {
    game.setGameOverPlayable(false, music.melodyPlayable(music.zapped), true)
    game.gameOver(false)
})
controller.player2.onEvent(ControllerEvent.Connected, function () {
	
})
tiles.setCurrentTilemap(tilemap`level1`)
info.setLife(3)
effects.smiles.startScreenEffect(500)
let mySprite2 = sprites.create(img`
    . . . . . 3 3 3 . . . . . . . . 
    . . . . 3 2 2 2 3 . . . . . . . 
    . . . 3 2 . 2 . 2 3 . . . . . . 
    . . . . 3 2 2 2 2 3 . . . . . . 
    . . . . . 3 2 2 2 3 . . . . . . 
    . . . . . . 3 2 2 3 . . . . . . 
    . . . . . . . 3 3 . . . . . . . 
    . . . . 3 . . 3 3 . . 3 . . . . 
    . . . . . 3 . 3 3 . 3 . . . . . 
    . . . . . . 3 3 3 3 . . . . . . 
    . . . . . . . 3 3 . . . . . . . 
    . . . . . . . 3 3 . . . . . . . 
    . . . . . . 3 . . 3 . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
game.setGameOverMessage(true, ":)")
game.setGameOverMessage(false, ":)")
game.setGameOverEffect(true, effects.blizzard)
game.setGameOverEffect(false, effects.melt)
controller.player2.moveSprite(mySprite2)
let mySprite = sprites.create(img`
    . . . . . 3 3 3 . . . . . . . . 
    . . . . 3 2 2 2 3 . . . . . . . 
    . . . 3 2 . 2 . 2 3 . . . . . . 
    . . . . 3 2 2 2 2 3 . . . . . . 
    . . . . . 3 2 2 2 3 . . . . . . 
    . . . . . . 3 2 2 3 . . . . . . 
    . . . . . . . 3 3 . . . . . . . 
    . . . . 3 . . 3 3 . . 3 . . . . 
    . . . . . 3 . 3 3 . 3 . . . . . 
    . . . . . . 3 3 3 3 . . . . . . 
    . . . . . . . 3 3 . . . . . . . 
    . . . . . . . 3 3 . . . . . . . 
    . . . . . . 3 . . 3 . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
controller.player1.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
