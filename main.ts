input.onButtonPressed(Button.A, function () {
	
})
OLED.init(128, 64)
basic.forever(function () {
    OLED.writeStringNewLine(Freenove.Thermistor(AnalogPin.P0).toString())
})
