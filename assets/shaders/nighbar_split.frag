#pragma header

// Splits red and blue apart from the middle of the screen.
uniform float _amount;

void main()
{
    vec2 uv = openfl_TextureCoordv;
    vec2 shift = (uv - 0.5) * _amount * 2.0;
    vec4 color = flixel_texture2D(bitmap, uv);
    color.r = flixel_texture2D(bitmap, uv + shift).r;
    color.b = flixel_texture2D(bitmap, uv - shift).b;
    gl_FragColor = color;
}
