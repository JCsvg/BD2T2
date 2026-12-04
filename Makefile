# O PDF sai na raiz do projeto: make gera ./Neo4J-Grafos-JC.pdf, make clean apaga.
.PHONY: all clean
all:
	@bash latex/.make/build.sh
clean:
	@rm -rf latex/build Neo4J-Grafos-JC.pdf
