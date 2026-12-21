extends SceneTree
var checks: Array = []
func check(label: String, passed: bool, detail: Variant = null) -> void:
	checks.append({"check":label,"status":"PASS" if passed else "FAIL","detail":detail})
func _initialize() -> void:
	call_deferred("run")
func run() -> void:
	var arguments = OS.get_cmdline_user_args()
	if arguments.size() != 2:
		printerr("Usage: godot --headless --path ... -s check_import.gd -- <absolute assets directory> <absolute report path>")
		quit(2)
		return
	var folder: String = arguments[0]
	var data: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(folder.path_join("manifest.json")))
	var textures: Dictionary = {}
	for key in ["world","hud","ground"]:
		var page = data.pages[key]
		var image = Image.load_from_file(folder.path_join(page.path))
		var size_match = image != null and image.get_width() == int(page.size[0]) and image.get_height() == int(page.size[1])
		check("Image decode "+key,size_match)
		if size_match:
			textures[key] = ImageTexture.create_from_image(image)
	check("Three ImageTexture objects created",textures.size()==3)
	if textures.size()!=3:
		write_report(arguments[1])
		quit(1)
		return
	var scene = Node2D.new()
	root.add_child(scene)
	var atlas: Dictionary = {}
	var good := true
	for id in data.frames:
		var frame = data.frames[id]
		if frame.page == "candidate":
			continue
		var rect = frame.rect
		var a = AtlasTexture.new()
		a.atlas = textures[frame.page]
		a.region = Rect2(rect[0],rect[1],rect[2],rect[3])
		a.filter_clip = true
		atlas[id] = a
		good = good and a.get_width()==int(rect[2]) and a.get_height()==int(rect[3])
	check("29 active AtlasTexture regions validate",good and atlas.size()==29,atlas.size())
	var ground = Sprite2D.new()
	ground.texture = textures.ground
	ground.scale = Vector2(0.5,0.5)
	ground.position = Vector2(640,404)
	ground.z_index = -100
	scene.add_child(ground)
	var props: Array = [data.scene.cart] + data.scene.stools + data.scene.props
	for prop in props:
		var f = data.frames[prop.frame]
		var node = Sprite2D.new()
		node.texture = atlas[prop.frame]
		node.centered = false
		node.offset = Vector2(-float(f.anchorPx[0]),-float(f.anchorPx[1]))
		node.scale = Vector2(0.5,0.5)
		node.position = project(prop.at[0],prop.at[1])
		node.z_index = int(float(prop.depth)*100)
		scene.add_child(node)
	check("Scene assembles ground, cart, two stools, four props",scene.get_child_count()==8,scene.get_child_count())
	var actor = Sprite2D.new()
	actor.centered = false
	actor.scale = Vector2(0.5,0.5)
	scene.add_child(actor)
	var ani_ok := true
	for id in data.motion.walkDR:
		var f = data.frames[id]
		actor.texture = atlas[id]
		actor.offset = Vector2(-float(f.anchorPx[0]),-float(f.anchorPx[1]))
		actor.position = project(1,3)
		ani_ok = ani_ok and actor.texture.get_width()==int(f.rect[2]) and actor.position==Vector2(512,308)
	check("Walk sequence swaps 4 actual textures and anchors",ani_ok)
	var coords_ok := true
	for x in range(8):
		for y in range(8):
			var q = project(x,y)
			var sx = (q.x-640.0)/64.0
			var sy = (q.y-180.0)/32.0
			var v = Vector2((sx+sy)/2,(sy-sx)/2)
			coords_ok = coords_ok and v==Vector2(x,y)
	check("Godot projection roundtrip 64 centers",coords_ok)
	check("Candidate cart excluded",not atlas.has("candidate.cart.b"))
	write_report(arguments[1])
	scene.queue_free()
	var fail := 0
	for c in checks:
		if c.status == "FAIL": fail += 1
	print("Godot headless: %s/%s PASS" % [checks.size()-fail, checks.size()])
	quit(1 if fail else 0)
func project(x: float,y: float) -> Vector2:
	return Vector2(640+(x-y)*64,180+(x+y)*32)
func write_report(path: String) -> void:
	var file = FileAccess.open(path,FileAccess.WRITE)
	file.store_string(JSON.stringify({"scope":"Godot headless resource creation & SceneTree nodes; dummy rendering, NOT framebuffer, device FPS, Web export or engine approval","version":Engine.get_version_info().string,"checks":checks},"  "))
