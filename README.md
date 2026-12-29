# Letterboard speller

A full-screen letterboard for iPad. The person touches one letter at a time. The board works out when a word has been fully spelled and says it aloud in a natural female voice. It never completes a word for the speller.

**Open it:** https://hawkeye-prog.github.io/speller/

On an iPad, open the address in Safari, then choose Share > Add to Home Screen. Once everything has loaded, it also works without internet.

- `.` `?` `!` end a word at once. `Space` ends it too, and says it even if the board does not know it. `123` opens the number board.
- Board colors: touch `123`, then the colored circle. Dark blue, orange, green, plum, black and white; the choice is remembered.
- What is spelled stays on the device. Only the spelling rhythm and unusual names are remembered, in that browser.
- `index.html` holds the board and the word-ending detector, and `language.bin` its language model. `voice-*.mp3` hold the recorded words.

## Credits

- Voice: recorded with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0)
- Lettering: Atkinson Hyperlegible, Braille Institute
- Word statistics: counted from the OpenSubtitles 2018 collection at [OPUS](https://opus.nlpl.eu/)
