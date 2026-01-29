scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile4`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level2`)
    tiles.placeOnTile(mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)), tiles.getTileLocation(21, 49))
    tiles.placeOnTile(mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)), tiles.getTileLocation(22, 49))
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile8`, function (sprite, location) {
    game.splash("jeremy's note 3: so far every thing is going good", "except for experiment 473")
    tiles.setTileAt(tiles.getTileLocation(22, 37), assets.tile`myTile7`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile23`, function (sprite, location) {
    mySprite = sprites.create(img`
        ................
        ................
        ....211bb211....
        ....1f2bb1f2....
        ....211bb121....
        .......bb.......
        .......bb.......
        .....bbbbbb.....
        .....221212.....
        .....bbbbbb.....
        .......bb.......
        ......bbbb......
        .....bbbbbb.....
        ....bbbbbbbb....
        ...bbb.bb.bbb...
        ...cc..bb..cc...
        ..fff..bb.fff...
        ..fff..bb.fff...
        ..fff..bb.fff...
        .......bb.......
        .......bb.......
        .......bb.......
        .......bb.......
        ......bbb.......
        ......b.bb......
        .....bb...b.....
        .....b....b.....
        ....fff...fff...
        ....fbf...fbf...
        ....fff...fff...
        `, SpriteKind.Enemy)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(34, 26))
})
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`level1`)
splitScreen.setBorderColor(15)
mp.setPlayerSprite(mp.playerSelector(mp.PlayerNumber.One), sprites.create(img`
    . . . . f f f f . . . . 
    . . f f e e e e f f . . 
    . f f e e e e e e f f . 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 4 4 4 4 4 4 e 4 f 
    f 4 4 f f 4 4 f f 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d d e f . 
    . f f e 4 4 4 4 e f f . 
    e 4 f b 1 1 1 1 b f 4 e 
    4 d f 1 1 1 1 1 1 f d 4 
    4 4 f 6 6 6 6 6 6 f 4 4 
    . . . f f f f f f . . . 
    . . . f f . . f f . . . 
    `, SpriteKind.Player))
mp.setPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two), sprites.create(img`
    . . . . f f f f . . . . 
    . . f f e e e e f f . . 
    . f f e e e e e e f f . 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 4 4 4 4 4 4 e 4 f 
    f 4 4 f f 4 4 f f 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d d e f . 
    . f f e 4 4 4 4 e f f . 
    e 4 f b 1 1 1 1 b f 4 e 
    4 d f 1 1 1 1 1 1 f d 4 
    4 4 f 6 6 6 6 6 6 f 4 4 
    . . . f f f f f f . . . 
    . . . f f . . f f . . . 
    `, SpriteKind.Player))
animation.runImageAnimation(
mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)),
[img`
    . . . . f f f f . . . . 
    . . f f e e e e f f . . 
    . f f e e e e e e f f . 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 1 1 4 4 1 1 e 4 f 
    f 4 4 1 f 4 4 f 1 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d d e f . 
    . f f e 4 4 4 4 e f f . 
    e 4 f b 9 9 9 9 b f 4 e 
    4 d f 9 9 9 9 9 9 f d 4 
    4 4 f 6 6 6 6 6 6 f 4 4 
    . . . f f f f f f . . . 
    . . . f f . . f f . . . 
    `,img`
    . . . . . . . . . . . . 
    . . . . f f f f . . . . 
    . . f f e e e e f f . . 
    . f f e e e e e e f f . 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 1 1 4 4 1 1 e 4 f 
    f 4 4 1 f 4 4 f 1 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d d e f . 
    . f f e 4 4 4 4 e f f . 
    . e f b 9 9 9 9 b f e . 
    e 4 f 9 9 9 9 9 9 f 4 e 
    4 d f 6 6 6 6 6 6 f d 4 
    4 4 . f f f f f f . 4 4 
    `],
500,
true
)
animation.runImageAnimation(
mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)),
[img`
    . . . . f f f f . . . . 
    . . f f e e e e f f . . 
    . f f e e e e e e f f . 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 1 1 4 4 1 1 e 4 f 
    f 4 4 1 f 4 4 f 1 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d d e f . 
    . f f e 4 4 4 4 e f f . 
    e 4 f f 2 2 2 2 f f 4 e 
    4 d f 2 2 2 2 2 2 f d 4 
    4 4 f 4 4 4 4 4 4 f 4 4 
    . . . f f f f f f . . . 
    . . . f f . . f f . . . 
    `,img`
    . . . . . . . . . . . . 
    . . . . f f f f . . . . 
    . . f f e e e e f f . . 
    . f f e e e e e e f f . 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 1 1 4 4 1 1 e 4 f 
    f 4 4 1 f 4 4 f 1 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d d e f . 
    . f f e 4 4 4 4 e f f . 
    . e f f 2 2 2 2 f f e . 
    e 4 f 2 2 2 2 2 2 f 4 e 
    4 d f 4 4 4 4 4 4 f d 4 
    4 4 . f f f f f f . 4 4 
    `],
500,
true
)
mp.moveWithButtons(mp.playerSelector(mp.PlayerNumber.One), 50, 50)
mp.moveWithButtons(mp.playerSelector(mp.PlayerNumber.Two), 50, 50)
tiles.placeOnTile(mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)), tiles.getTileLocation(7, 15))
tiles.placeOnTile(mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)), tiles.getTileLocation(8, 15))
splitScreen.cameraFollowSprite(splitScreen.Camera.Camera1, mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.One)))
splitScreen.cameraFollowSprite(splitScreen.Camera.Camera2, mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)))
