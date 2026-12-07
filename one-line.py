r=list(__import__('csv').reader(__import__('sys').stdin));print('\n'.join(['| '+' | '.join(r[0])+' |','| '+' | '.join(['---']*len(r[0]))+' |']+['| '+' | '.join(x)+' |' for x in r[1:]]))
