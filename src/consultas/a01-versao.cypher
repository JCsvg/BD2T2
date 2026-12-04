//: tabela
CALL dbms.components() YIELD versions, edition
RETURN versions[0] AS neo4j, edition AS edicao, gds.version() AS gds;
