scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    info.changeLifeBy(-1)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    info.changeLifeBy(1)
})
info.onLifeZero(function () {
    game.reset()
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
