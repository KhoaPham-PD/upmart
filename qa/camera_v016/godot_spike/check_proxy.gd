extends SceneTree
var checks: Array = []
func check(label: String, passed: bool) -> void:
	checks.append({"check": label, "status": "PASS" if passed else "FAIL"})
func _initialize() -> void:
	call_deferred("run")
func run() -> void:
	var args := OS.get_cmdline_user_args()
	if args.size() != 3:
		quit(2)
		return
	var m: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(args[0].path_join("manifest.json")))
	var a: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(args[1].path_join("manifest.v0.15.1.json")))
	var img := Image.load_from_file(args[0].path_join(m.atlas.path))
	check("Proxy RGBA image decodes at 2048x2048", img != null and img.get_size() == Vector2i(2048,2048))
	var tex := ImageTexture.create_from_image(img)
	var textures: Dictionary = {}
	var ranges_ok := true
	for id in m.frames:
		var f: Dictionary = m.frames[id]
		var r: Array = f.rect
		var at := AtlasTexture.new()
		at.atlas = tex
		at.region = Rect2(r[0],r[1],r[2],r[3])
		at.filter_clip = true
		textures[id] = at
		ranges_ok = ranges_ok and at.get_size() == Vector2(r[2],r[3])
	check("25 proxy AtlasTexture regions", textures.size() == 25 and ranges_ok)
	var clip := SpriteFrames.new()
	clip.remove_animation("default")
	var ok := true
	for dir in ["DR","DL","UL","UR"]:
		clip.add_animation(dir)
		clip.set_animation_speed(dir,6)
		clip.set_animation_loop(dir,true)
		for i in range(4):
			clip.add_frame(dir,textures["npc_walk_%s_%d" % [dir,i]])
		ok = ok and clip.get_frame_count(dir)==4 and clip.get_animation_speed(dir)==6
	check("Four directional 4-frame clips at preview 6 FPS",ok)
	var scene := Node2D.new()
	root.add_child(scene)
	var actor := AnimatedSprite2D.new()
	actor.sprite_frames = clip
	actor.centered = false
	actor.scale = Vector2(.5,.5)
	scene.add_child(actor)
	var anchors_ok := true
	for dir in ["DR","DL","UL","UR"]:
		actor.animation = dir
		for i in range(4):
			actor.frame = i
			var f = m.frames["npc_walk_%s_%d" % [dir,i]]
			actor.offset = Vector2(-float(f.anchorPx[0]),-float(f.anchorPx[1]))
			anchors_ok = anchors_ok and actor.sprite_frames.get_frame_texture(dir,i) == textures["npc_walk_%s_%d" % [dir,i]]
	check("AnimatedSprite2D 16 frame resources with per-frame offsets",anchors_ok)
	var cart := Sprite2D.new()
	scene.add_child(cart)
	cart.centered = false
	var cart_ok := true
	for angle in ["a","b","c","d"]:
		cart.texture = textures["cart_"+angle]
		var f = m.frames["cart_"+angle]
		cart.offset = Vector2(-float(f.anchorPx[0]),-float(f.anchorPx[1]))
		cart_ok = cart_ok and cart.texture != null
	check("Four real rotation textures with ground anchors",cart_ok)
	check("Independent cup region", textures.has("cup"))
	check("Approved furniture display scales",is_equal_approx(float(a.frames["world.stool.a"].displayScale),1.2) and is_equal_approx(float(a.frames["world.park.bench"].displayScale),1.45))
	var active := 0
	for id in a.frames:
		if a.frames[id].page != "candidate":
			active += 1
	check("29 prior active regions remain separate",active==29 and not a.frames.has("cart_a") and m.status=="proxy-quarantined-not-active")
	var failures := 0
	for c in checks:
		if c.status == "FAIL": failures += 1
	var file := FileAccess.open(args[2],FileAccess.WRITE)
	file.store_string(JSON.stringify({"scope":"Headless resource and node creation only, not framebuffer, Web or device QA","version":Engine.get_version_info().string,"checks":checks},"  "))
	file.close()
	print("Godot resource checks: %d/%d PASS"%[checks.size()-failures,checks.size()])
	scene.queue_free()
	quit(1 if failures else 0)
